import {
  SiPython,
  SiDjango,
  SiFastapi,
  SiFlask,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiGithub,
  SiTensorflow,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiCelery,
  SiSwagger,
  SiJupyter,
  SiGit,
} from "react-icons/si";
import { FaDatabase, FaChartLine, FaBrain, FaAws, FaLock, FaTerminal, FaChartPie, FaRoute } from "react-icons/fa6";

const TechStack = () => {
  return (
    <div className="techstack" id="techstack">
      <h2>My Techstack</h2>

      {/* Categorized Technical Skills Block Grid */}
      <div className="skills-grid-container section-container">
        {/* Category 1 */}
        <div className="skills-category">
          <h3>Backend & APIs</h3>
          <div className="skills-list">
            <div className="skill-block"><SiPython className="skill-icon" /> Python</div>
            <div className="skill-block"><SiDjango className="skill-icon" /> Django</div>
            <div className="skill-block"><FaTerminal className="skill-icon" /> DRF</div>
            <div className="skill-block"><SiFastapi className="skill-icon" /> FastAPI</div>
            <div className="skill-block"><SiFlask className="skill-icon" /> Flask</div>
            <div className="skill-block"><FaLock className="skill-icon" /> JWT Auth</div>
            <div className="skill-block"><FaRoute className="skill-icon" /> Microservices</div>
            <div className="skill-block"><SiCelery className="skill-icon" /> Celery</div>
            <div className="skill-block"><SiSwagger className="skill-icon" /> Swagger</div>
          </div>
        </div>

        {/* Category 2 */}
        <div className="skills-category">
          <h3>Databases & Caching</h3>
          <div className="skills-list">
            <div className="skill-block"><SiPostgresql className="skill-icon" /> PostgreSQL</div>
            <div className="skill-block"><SiMysql className="skill-icon" /> MySQL</div>
            <div className="skill-block"><SiMongodb className="skill-icon" /> MongoDB</div>
            <div className="skill-block"><SiRedis className="skill-icon" /> Redis</div>
            <div className="skill-block"><FaDatabase className="skill-icon" /> SQL</div>
          </div>
        </div>

        {/* Category 3 */}
        <div className="skills-category">
          <h3>Data Science & ML</h3>
          <div className="skills-list">
            <div className="skill-block"><SiPandas className="skill-icon" /> Pandas</div>
            <div className="skill-block"><SiNumpy className="skill-icon" /> NumPy</div>
            <div className="skill-block"><SiScikitlearn className="skill-icon" /> Scikit-learn</div>
            <div className="skill-block"><SiTensorflow className="skill-icon" /> TensorFlow</div>
            <div className="skill-block"><FaChartLine className="skill-icon" /> Matplotlib</div>
            <div className="skill-block"><FaChartPie className="skill-icon" /> Seaborn</div>
            <div className="skill-block"><SiJupyter className="skill-icon" /> Jupyter</div>
            <div className="skill-block"><FaBrain className="skill-icon" /> Machine Learning</div>
            <div className="skill-block"><FaChartLine className="skill-icon" /> EDA & Stats</div>
          </div>
        </div>

        {/* Category 4 */}
        <div className="skills-category">
          <h3>DevOps & Infrastructure</h3>
          <div className="skills-list">
            <div className="skill-block"><SiDocker className="skill-icon" /> Docker</div>
            <div className="skill-block"><FaAws className="skill-icon" /> AWS Cloud</div>
            <div className="skill-block"><SiGit className="skill-icon" /> Git</div>
            <div className="skill-block"><SiGithub className="skill-icon" /> GitHub Actions</div>
            <div className="skill-block"><FaTerminal className="skill-icon" /> CI/CD Pipelines</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechStack;
