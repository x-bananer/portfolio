import styles from "./plate-wide.module.scss";

interface PlateWideProps {
	image?: string | null;
	title?: string;
	description?: string;
	startDate?: string;
	endDate?: string;
	isInteractive?: boolean;
}

const PlateWide = ({ image, title, description, startDate, endDate, isInteractive = false }: PlateWideProps) => {
	const period = startDate || endDate ? startDate + " – " + endDate : null;

	return (
		<div className={`${styles["plate-wide"]} ${isInteractive ? styles["plate-wide--interactive"] : ""}`}>
			<div className={styles["plate-wide__header"]}>
				<div className={styles["plate-wide__media"]}>
                    {image &&
                        <img
                            className={styles["plate-wide__image"]}
                            src={image}
                            alt={title}
                        />
                    }
                    {title &&
                        <p className={styles["plate-wide__title"]}>
                            {title}
                        </p>
                    }
				</div>
				{period &&
					<div className={styles["plate-wide__caption"]}>
                        {period}
                    </div>
                }
			</div>
            {description &&
                <p className={styles["plate-wide__content"]}>
                    {description.split('\n').map((line, idx) => (
                        <span key={idx}>
                            {line}
                            <br />
                        </span>
                    ))}
                </p>
            }
		</div>
	);
};

export default PlateWide;
