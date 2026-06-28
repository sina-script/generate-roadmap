import styles from "./TechCard.module.css";

function TechCard({title,description,step,imgSrc}) {
  return (
    <article className={styles.card}>
      <div className={styles.iconContainer}>
        <span className={styles.icon}>
          <img src={imgSrc} alt="technology icon" />
        </span>
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.footer}>
        <span className={styles.tag}>setp {step}</span>
      </div>
    </article>
  );
}

export default TechCard;
