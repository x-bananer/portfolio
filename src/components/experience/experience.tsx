import styles from "./experience.module.scss";

import duotekLogo from "../../assets/images/duotek-logo.png";
import rosbankLogo from "../../assets/images/sgbank-logo.png";

import PlateWide from "../_block/plate-wide/plate-wide";

const Experience = () => {
	const EXPERIENCES = [
		{
			image: duotekLogo,
			title: "Frontend Developer at Duotek LLC",
			startDate: "Feb. 2022",
			endDate: "Nov. 2025",
			description: `At Duotek, a software development company focused on building scalable web services, I contributed to 11 client-facing products, taking responsibility for frontend development on 7 of them, from implementation to production release. The projects included international B2B platforms, e-commerce, streaming services, data aggregation and analytics tools, and mobile applications.`,
			link: "https://duotek.ru/about",
		},
		{
			image: rosbankLogo,
			title: "Web Development Intern at Société Générale",
			startDate: "Sept. 2021",
			endDate: "Feb. 2022",
			description: `During my internship at Rosbank, then a subsidiary of the French banking group Société Générale, I was the sole frontend developer in a backend-focused team. I led the frontend development of an internal IT service platform using Vue 2 and also worked with Python and Django. Throughout the project, I participated in planning, communicated with internal stakeholders, designed the UI, and iteratively delivered features based on employee feedback.`,
			link: "https://particuliers.sg.fr/",
		},
		{
			image: null,
			title: "Multimedia Content Creator and Team Lead",
			startDate: "Apr. 2016",
			endDate: "Jul. 2021",
			description: `Originally trained in media and communication, I worked as a reporter and editor in several media outlets across Kazakhstan and Russia, leading a department with a team of 10 authors for two years. Curated and structured content, oversaw visual design, and managed social media channels. Produced multimedia materials and digital longreads. This experience shaped my approach to content structure, visual clarity, and user-centered communication, which I now apply in team-based projects and interface development.`,
		},
	];

	return (
		<div className={styles["experience"]}>
			<section className={styles["experience"]}>
				<div className={`${styles["experience__container"]} layout`}>
					<div className={styles["experience__header"]}>
						<h2 className={styles["experience__title"]}>
							<span className="text-display">My </span>{" "}
							<span className="text-display text-w-800">
								Experience
							</span>
						</h2>
					</div>
					<div className={styles["experience__content"]}>
						<ul className={styles["experience__list"]}>
							{EXPERIENCES.map((item, index) => (
								<li key={index}>
									{item.link ? (
										<a href={item.link} target="_blank" rel="noreferrer">
											<PlateWide
												image={item.image}
												title={item.title}
												startDate={item.startDate}
												endDate={item.endDate}
												description={item.description}
												isInteractive
											/>
										</a>
									) : (
										<PlateWide
											image={item.image}
											title={item.title}
											startDate={item.startDate}
											endDate={item.endDate}
											description={item.description}
										/>
									)}
								</li>
							))}
						</ul>
					</div>
				</div>
			</section>
		</div>
	);
};

export default Experience;
