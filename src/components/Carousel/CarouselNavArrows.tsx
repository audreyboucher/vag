import clsx from 'clsx';
import ChevronLeft from '@mui/icons-material/ChevronLeft';
import ChevronRight from '@mui/icons-material/ChevronRight';

interface CarouselNavArrowsProps {
  pagesAmount?: number;
  goToPrev: () => void;
  goToNext: () => void;
}

export function CarouselNavArrows({
  pagesAmount = 1,
  goToPrev,
  goToNext,
}: Readonly<CarouselNavArrowsProps>) {
  const styles = 'absolute top-1/2 -translate-y-1/2 bg-primary/80 p-2 rounded-full shadow hover:bg-white transition';

  return pagesAmount > 1 && (
    <>
      <button
        type="button"
        onClick={goToPrev}
        aria-label="Photos précédentes"
        className={clsx(styles, 'left-2')}
      >
        <ChevronLeft />
      </button>
      <button
        type="button"
        onClick={goToNext}
        aria-label="Photos suivantes"
        className={clsx(styles, 'right-2')}
      >
        <ChevronRight />
      </button>
    </>
  );
}