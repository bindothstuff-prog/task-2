import { useState } from 'react';
import styles from './app.module.css';
import data from './data.json';

export const App = () => {
	// Можно задать 2 состояния — steps и activeIndex

	const [steps, setSteps] = useState(data)
	const [activeIndex, setActiveIndex] = useState(0)

	const isFirstStep = activeIndex === 0
	const isLastStep = activeIndex === steps.length - 1

	const stepForward = () => {
		if (!isLastStep) {
			setActiveIndex((prev) => prev + 1)
		}
	}

	const stepBackward = () => {
		if (!isFirstStep) {
			setActiveIndex((prev) => prev - 1)
		}
	}

	const startOver = () => {
		setActiveIndex(0)
	}

	// И определить 3 обработчика: Клик назад, Клик вперед, Начать сначала

	// И 2 переменных-флага — находимся ли мы на первом шаге, и находимся ли на последнем

	return (
		<div className={styles.container}>
			<div className={styles.card}>
				<h1>Инструкция по готовке пельменей</h1>
				<div className={styles.steps}>
					<div className={styles['steps-content']}>
						{steps[activeIndex].content}
					</div>
					<ul className={styles['steps-list']}>
						{/* Выводите <li> с помощью массива steps и метода map(), подставляя в разметку нужные значения и классы */}
						{steps.map((step, index) => {
							const isDone = index <= activeIndex
							const isActive = index === activeIndex

							let itemClass = styles['steps-item']
							if (isDone) itemClass += ` ${styles.done}`
							if (isActive) itemClass += ` ${styles.active}`

							return (
								<li key={step.id} className={itemClass}>
									<button className={styles['steps-item-button']} onClick={() => setActiveIndex(index)}>
										{index + 1}
									</button>
									{steps[activeIndex].title}
								</li>
							)
						})}
					</ul>
					<div className={styles['buttons-container']}>
						<button className={styles.button} onClick={stepBackward} disabled={isFirstStep}>Назад</button>
						<button className={styles.button} onClick={isLastStep ? startOver : stepForward}>
							{isLastStep ? 'Начать сначало' : 'Далее'}
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};
