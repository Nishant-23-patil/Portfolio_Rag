import os
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock, patch

from qdrant_client import QdrantClient

from backend import rag_engine


class StubKnowledgeBase:
    def __init__(self, chunks):
        self.chunks = chunks
        self.last_section = None

    def search(self, query, top_k=5, section=None):
        self.last_section = section
        return [
            (chunk, 1.0)
            for chunk in self.chunks
            if section is None or chunk.section == section
        ][:top_k]


class ResumeRagTests(unittest.TestCase):
    def test_build_chunks_extracts_sections_from_resume_documents(self):
        resume_text = (
            "PROFESSIONAL EXPERIENCE\n"
            "Python Developer Intern at Oasis Infobyte\n"
            "Built Python applications.\n"
            "TECHNICAL SKILLS\n"
            "Python, FastAPI, REST APIs\n"
        )
        with tempfile.TemporaryDirectory() as temp_dir:
            resume_path = Path(temp_dir) / "candidate.pdf"
            resume_path.touch()
            with (
                patch.object(rag_engine, "BACKEND_DIR", Path(temp_dir)),
                patch.object(rag_engine, "_read_resume", return_value=resume_text),
            ):
                chunks = rag_engine.build_resume_chunks()

        self.assertEqual(chunks[0].section, "Experience")
        self.assertEqual(chunks[0].source, "candidate.pdf")
        self.assertEqual(chunks[-1].section, "Skills")
        self.assertIn("FastAPI", chunks[-1].content)

    def test_qdrant_sparse_vectors_index_and_filter_resume_passages(self):
        chunks = [
            rag_engine.ResumeChunk(
                "skills:0",
                "resume.pdf",
                "Skills",
                "Backend frameworks",
                "Frameworks include Python, Django, FastAPI, and Flask.",
            ),
            rag_engine.ResumeChunk(
                "projects:0",
                "resume.pdf",
                "Projects",
                "Nova",
                "Built Nova, a Python and Flask assistant.",
            ),
        ]
        client = QdrantClient(":memory:")
        try:
            knowledge_base = rag_engine.ResumeKnowledgeBase(chunks, client, "resume-test")
            results = knowledge_base.search("frameworks backend fastapi", section="Skills")
            points, _ = client.scroll(
                collection_name="resume-test",
                with_payload=True,
                limit=10,
            )
        finally:
            client.close()

        self.assertEqual([chunk.section for chunk, _ in results], ["Skills"])
        self.assertIn("FastAPI", results[0][0].content)
        self.assertEqual(len(points), 2)

    def test_common_questions_are_routed_to_matching_resume_sections(self):
        chunks = [
            rag_engine.ResumeChunk("summary", "resume.pdf", "Summary", "Summary", "Nishant is an AI graduate."),
            rag_engine.ResumeChunk("contact", "resume.pdf", "Contact", "Contact", "Email: nishant@example.com."),
            rag_engine.ResumeChunk("education", "resume.pdf", "Education", "Education", "Bachelor of Engineering."),
            rag_engine.ResumeChunk("projects", "resume.pdf", "Projects", "Nova", "Built the Nova assistant."),
            rag_engine.ResumeChunk("skills", "resume.pdf", "Skills", "Backend skills", "Python, Django, and FastAPI."),
        ]
        knowledge_base = StubKnowledgeBase(chunks)
        questions = {
            "Who is Nishant?": "Summary",
            "Tell me about yourself": "Summary",
            "What is his objective?": "Summary",
            "What is his email?": "Contact",
            "What is his educational background?": "Education",
            "What projects has he built?": "Projects",
            "Which frameworks does he know?": "Skills",
        }

        with patch.object(rag_engine, "get_knowledge_base", return_value=knowledge_base):
            with patch.dict(os.environ, {"GROQ_API_KEY": ""}):
                for question, expected_section in questions.items():
                    with self.subTest(question=question):
                        response = rag_engine.answer_question(question, [])
                        self.assertEqual(response["sources"], [f"[1] resume.pdf · {expected_section}"])
                        self.assertEqual(knowledge_base.last_section, expected_section)
                        self.assertNotEqual(response["answer"], rag_engine.ABSTAIN_MESSAGE)

    def test_groq_answers_using_only_retrieved_passages(self):
        chunk = rag_engine.ResumeChunk(
            "skills", "resume.pdf", "Skills", "Frameworks", "Python, Django, and FastAPI."
        )
        knowledge_base = StubKnowledgeBase([chunk])
        groq_client = Mock()
        groq_client.chat.completions.create.return_value = SimpleNamespace(
            choices=[SimpleNamespace(message=SimpleNamespace(content="He lists Django and FastAPI. [1]"))]
        )

        with patch.object(rag_engine, "get_knowledge_base", return_value=knowledge_base):
            with patch.object(rag_engine, "Groq", return_value=groq_client):
                with patch.dict(os.environ, {"GROQ_API_KEY": "test-key"}):
                    response = rag_engine.answer_question(
                        "tell me more",
                        [
                            rag_engine.Turn(role="user", content="Which frameworks does he know?"),
                            rag_engine.Turn(role="assistant", content="Unsupported claim from an earlier answer."),
                        ],
                    )

        self.assertEqual(response["mode"], "groq-rag")
        self.assertIn("Django", response["answer"])
        self.assertEqual(groq_client.chat.completions.create.call_count, 1)
        messages = groq_client.chat.completions.create.call_args.kwargs["messages"]
        system_message = messages[0]["content"]
        self.assertIn("Python, Django, and FastAPI.", system_message)
        self.assertIn("resume.pdf", system_message)
        self.assertNotIn("Unsupported claim from an earlier answer.", str(messages))
        self.assertEqual(messages[1]["content"], "Which frameworks does he know? tell me more")

    def test_query_expansion_uses_local_resume_intents(self):
        self.assertEqual(
            rag_engine._expand_query("Which frameworks does he know?"),
            "Which frameworks does he know? framework backend api",
        )

    def test_off_topic_request_abstains_without_retrieval(self):
        with patch.object(rag_engine, "get_knowledge_base") as get_knowledge_base:
            response = rag_engine.answer_question("What is his favorite movie?", [])

        self.assertEqual(response["answer"], rag_engine.ABSTAIN_MESSAGE)
        get_knowledge_base.assert_not_called()


if __name__ == "__main__":
    unittest.main()
