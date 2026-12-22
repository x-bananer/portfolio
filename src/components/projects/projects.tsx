import styles from "./projects.module.scss";

import Media from "../_block/media/media";

import fav from '../../assets/images/fav.png';

import lsm from "../../assets/images/projects/lsm.png";
import epl from "../../assets/images/projects/epl.png";
import ihe from "../../assets/images/projects/ihe.png";
import idw from "../../assets/images/projects/idw.png";
import gpm from "../../assets/images/projects/gpm.png";
import auth from "../../assets/images/projects/auth.png";
import astra from "../../assets/images/projects/astra.png";
import alexandria from "../../assets/images/projects/alexandria.png";

const Projects = () => {
	const PROJECTS = [
		{
			image: gpm,
			title: "DrujbaMusic",
			description: `DrujbaMusic is a professional platform for using music tracks in commercial projects. The interface includes advanced filtering by genre, mood, instruments, and country, as well as navigation through curated playlists and albums. A web-based audio player, download options, and internal documentation tools for industry professionals were implemented. The platform supports the full user workflow from listening to preparing tracks for production use.`,
			role: "Frontend development at Duotek",
			technologies: "Vue.js, Nuxt.js",
		},
		{
			image: idw,
			title: "ID.World",
			description: `ID.World is a digital service focused on digital identification technologies and international eSIM sales. Modern landing pages were implemented with background video and multilingual support, along with a functional catalog for browsing and purchasing eSIMs across different countries. Particular attention was given to responsive design, loading performance, and a seamless user journey from product discovery to checkout.`,
			role: "Frontend development at Duotek",
			technologies: "Vue.js, Nuxt.js",
			link: `https://id.world/en`,
		},
		{
			image: auth,
			title: '@duotek/nuxt3-auth',
			description: `@duotek/nuxt3-auth is a custom authentication module for Nuxt 3, developed to address the lack of reliable built-in solutions. It supports configurable login and registration strategies, secure token storage via cookies, user data handling, and redirect control. Includes a dedicated $authFetch extension for authorized API requests. Was used across internal and client-facing projects at Duotek. More than 1,500 npm installs.`,
			role: "Module development at Duotek",
			technologies: "Vue.js, Nuxt.js",
			link: `https://www.npmjs.com/package/@duotek/nuxt3-auth`,
		},
		{
			image: astra,
			title: "ASTRA",
			description: `ASTRA is an experimental platform exploring how AI and software analytics can help student teams better understand their collaboration. The application collects metadata from GitHub, GitLab, and Google Docs, visualizes teamwork patterns, and generates AI-assisted reports based on observable development activity.`,
			role: "Full-stack development (independent project)",
			technologies: "Python, Flask, SQLModel, React, GitHub, GitLab, Google Docs APIs",
			link: "https://github.com/x-bananer/astra",
		},
		{
			image: lsm,
			title: "Legio Sound & Music",
			description: `Legio Sound & Music is a platform for licensing and streaming audio content designed for film, advertising, and media projects. It features user accounts with subscription options, playlist creation, and license management. A complex multi-level filtering system supports efficient content discovery. Audio is streamed seamlessly across devices without requiring full file downloads.`,
			role: "Frontend development at Duotek",
			technologies: "Vue.js, Nuxt.js",
			link: `https://legiosoundmusic.ru/en`,
		},
		{
			image: ihe,
			title: "iHels",
			description: `A full-featured online store was developed with a product catalog, advanced filtering, product pages, shopping cart, promo code system, and online payments. The service supports the entire user journey from product selection to checkout and is designed for scalability and integration with external systems such as CRM and logistics. An admin panel and a supplier dashboard were also implemented for managing listings, orders, and analytics.`,
			role: "Frontend development at Duotek",
			technologies: "Vue.js, Nuxt.js",
		},
		{
			image: alexandria,
			title: "Alexandria",
			description: `Alexandria is a JavaFX-based desktop application for quantitative analysis of large texts and text collections. It helps researchers find words and phrases, count how many times they are used in a text, and compare the results between texts. The application supports PDF and TXT files, fuzzy search, saved quotations, and three interface languages. The project has 371 automated tests.`,
			role: "Backend development (team project)",
			technologies: "Java 17, JavaFX, MariaDB, JDBC, Docker, Jenkins, JUnit, SonarCloud",
			link: "https://github.com/veiston/Alexandria-The-Text-Analysis-Tool",
		},
		{
			image: epl,
			title: "Explat",
			description: `Explat is a digital platform for international trade services. The system enables full-cycle interaction between clients and service providers, including service ordering, verification, and payment. It features dedicated user dashboards for both clients and suppliers, integrated chat for communication, and an admin panel for platform management. The architecture is designed for scalability and secure transaction processing.`,
			role: "Frontend development at Duotek",
			technologies: "Vue.js, Nuxt.js",
			link: `https://explat.kz/`,
		},
	];

	return (
		<div className={styles["projects"]}>
			<div className={`${styles["projects__container"]} layout`}>
				<div className={styles["projects__header"]}>
					<h2 className={styles["projects__title"]}>
						<img src={fav} alt="Manually written word" className={styles["projects__title-image"]} />
						<span className="text-display">My </span>{" "}
						<span className="text-display text-w-800">
							Projects
						</span>
					</h2>
				</div>
				<div className={styles["projects__content"]}>
					<ul className={styles["projects__list"]}>
						{PROJECTS.map((item, index) => (
							<li key={index}>
								<Media
									number={index + 1}
									image={item.image}
									title={item.title}
									description={item.description}
									role={item.role}
									technologies={item.technologies}
									link={item.link}
									isReversed={Boolean(index % 2)}
								/>
							</li>
						))}
					</ul>
				</div>
			</div>
			<Media></Media>
		</div>
	);
};

export default Projects;
