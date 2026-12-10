import classNames from 'classnames'

import { Semaphore } from '../semaphore/semaphore'
import type { SemaphoreData } from '../../types/semaphore'

import styles from './connected-semaphore.module.css'

type Props = {
  setSemaphoreHandler: () => void
  semaphore: SemaphoreData
  selectedSemaphore?: SemaphoreData
}

export function ConnectedSemaphore({
  setSemaphoreHandler,
  semaphore,
  selectedSemaphore
}: Props) {
  const isSelected =
    semaphore.type === selectedSemaphore?.type &&
    semaphore.number === selectedSemaphore?.number

  return (
    <div
      className={classNames(styles.connectedSemaphore, {
        [styles.connectedSemaphoreSelected]: isSelected
      })}
    >
      <Semaphore
        signalType={semaphore.signal}
        semaphoreType={semaphore.type}
        className={styles.semaphore}
      />
      <button
        type="button"
        aria-pressed={isSelected}
        onClick={setSemaphoreHandler}
      >
        {semaphore.label ?? `${semaphore.type}${semaphore.number}`}
      </button>
    </div>
  )
}
