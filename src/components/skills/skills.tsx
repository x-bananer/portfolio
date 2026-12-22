import styles from "./skills.module.scss";

import type { ReactNode } from "react";

import Plate from "../_block/plate/plate";

import { IoLogoVue } from "react-icons/io5";
import { SiNuxtdotjs } from "react-icons/si";
import { GiPineapple } from "react-icons/gi";
import { FaReact, FaJava, FaDatabase, FaRobot, FaShieldAlt } from "react-icons/fa";
import { SiRedux } from "react-icons/si";
import { SiTypescript } from "react-icons/si";
import { FaSass } from "react-icons/fa";
import { FaPython } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa6";
import { SiPostgresql } from "react-icons/si";
import { SiPrisma } from "react-icons/si";
import { SiVuetify } from "react-icons/si";
import { FaGitAlt } from "react-icons/fa6";
import { SiSocketdotio } from "react-icons/si";
import { SiI18Next } from "react-icons/si";
import { FaFigma } from "react-icons/fa";
import { SiVite } from "react-icons/si";
import { SiAxios } from "react-icons/si";
import { HiOutlineCloudDownload } from "react-icons/hi";
import { SiWebpack } from "react-icons/si";
import { BiLogoJavascript } from "react-icons/bi";
import { IoCubeOutline } from "react-icons/io5";
import { SiFlask } from "react-icons/si";
import { RiVuejsFill } from "react-icons/ri";
import { SiFastapi, SiDjango, SiMariadb, SiDocker, SiJenkins, SiSonarqube, SiSonarcloud, SiJunit5 } from "react-icons/si";
import { FaLinux } from "react-icons/fa";
import { TbBrandReactNative } from "react-icons/tb";
import { IoLogoCapacitor } from "react-icons/io5";
import { SiExpress } from "react-icons/si";
import { SiTailwindcss } from "react-icons/si";
import { SiJest } from "react-icons/si";
import { SiVitest } from "react-icons/si";
import { SiGithubactions } from "react-icons/si";
import { TbBrowserCheck } from "react-icons/tb";
import { TbSql, TbApi, TbCode, TbSettingsAutomation } from "react-icons/tb";

interface Skill {
	title: string;
	icon: ReactNode;
	wide?: boolean;
}

const Skills = () => {
	const SKILLS: Record<string, Skill[]> = {
		frontend: [
			{ title: "TypeScript", icon: <SiTypescript /> },
			{ title: "JavaScript", icon: <BiLogoJavascript /> },
			{ title: "React", icon: <FaReact /> },
			{ title: "Redux", icon: <SiRedux /> },
			{ title: "Vue.js", icon: <IoLogoVue /> },
			{ title: "Nuxt.js", icon: <SiNuxtdotjs /> },
			{ title: "Vuex", icon: <RiVuejsFill />},
			{ title: "Pinia", icon: <GiPineapple /> },
			{ title: "Tailwind CSS", icon: <SiTailwindcss /> },
			{ title: "Vuetify", icon: <SiVuetify /> },
			{ title: "Sass", icon: <FaSass /> },
			{ title: "Element Plus", icon: <IoCubeOutline /> },
			{ title: "i18next", icon: <SiI18Next /> },
			{ title: "ofetch", icon: <HiOutlineCloudDownload /> },
			{ title: "Axios", icon: <SiAxios /> },
			{ title: "Socket.io", icon: <SiSocketdotio /> },
		],
		mobile: [
			{ title: "React Native", icon: <TbBrandReactNative /> },
			{ title: "Capacitor", icon: <IoLogoCapacitor /> },
		],
		backend: [
			{ title: "Python", icon: <FaPython /> },
			{ title: "Java", icon: <FaJava /> },
			{ title: "SQL", icon: <TbSql /> },
			{ title: "Django", icon: <SiDjango /> },
			{ title: "Node.js", icon: <FaNodeJs /> },
			{ title: "Express.js", icon: <SiExpress /> },
			{ title: "PostgreSQL", icon: <SiPostgresql /> },
			{ title: "MariaDB", icon: <SiMariadb /> },
			{ title: "SQLModel", icon: <FaDatabase /> },
			{ title: "JDBC", icon: <FaDatabase /> },
			{ title: "REST APIs", icon: <TbApi /> },
			{ title: "Prisma", icon: <SiPrisma /> },
			{ title: "Flask", icon: <SiFlask /> },
			{ title: "FastAPI", icon: <SiFastapi /> },
		],
		testing: [
			{ title: "Jest", icon: <SiJest /> },
			{ title: "Vitest", icon: <SiVitest /> },
			{ title: "Playwright", icon: <TbBrowserCheck /> },
			{ title: "JUnit", icon: <SiJunit5 /> },
			{ title: "SonarQube", icon: <SiSonarqube /> },
			{ title: "SonarCloud", icon: <SiSonarcloud /> },
			{ title: "Aikido Security", icon: <FaShieldAlt /> },
		],
		tools: [
			{ title: "Linux/Unix", icon: <FaLinux />  },
			{ title: "Git", icon: <FaGitAlt /> },
			{ title: "GitHub Actions", icon: <SiGithubactions /> },
			{ title: "Docker", icon: <SiDocker /> },
			{ title: "Jenkins", icon: <SiJenkins /> },
			{ title: "Vite", icon: <SiVite /> },
			{ title: "Webpack", icon: <SiWebpack /> },
			{ title: "Figma", icon: <FaFigma /> },
		],
		ai: [
			{ title: "Coding Agents", icon: <FaRobot /> },
			{ title: "Agent Skills", icon: <TbCode /> },
			{ title: "Workflow Automation", icon: <TbSettingsAutomation />, wide: true },
		],
	};

	const CATEGORY_TITLES: { [key: string]: string } = {
		frontend: 'Frontend',
		backend: 'Backend & Data',
		testing: 'Testing & Quality',
		tools: 'Dev & Tools',
		mobile: 'Mobile',
		ai: 'AI & Automation',
	};

	return (
		<section className={styles["skills"]}>
			<div className={`${styles["skills__container"]} layout`}>
				<div className={styles["skills__header"]}>
					<h2 className={styles["skills__title"]}>
						<span className="text-display">My </span>{" "}
						<span className="text-display text-w-800">Skills</span>
					</h2>
					<p className={styles["skills__subtitle"]}>I’ve really used all of this in production on paid projects. Well... almost</p>
				</div>
				<div className={styles["skills__content"]}>
					{Object.entries(SKILLS).map(([category, items]) => (
						<div
							key={category}
							className={styles["skills__section"]}
						>
							<h3 className="mb-xxxl text-h1">
								{CATEGORY_TITLES[category]}
							</h3>
							<ul className={styles["skills__grid"]}>
								{items.map(({ title, icon, wide }) => (
									<li
										key={title}
										className={wide ? styles["skills__item--wide"] : undefined}
									>
										<Plate title={title} icon={icon} />
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Skills;
