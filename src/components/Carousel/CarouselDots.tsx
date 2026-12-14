import clsx from 'clsx';

interface CarouselDotsProps {
  paginationStartIndexes: number[];
  currentIndex: number;
  itemsAmount: number;
  goToSlide: (index: number) => void;
}

export function CarouselDots({
  paginationStartIndexes,
  currentIndex,
  itemsAmount,
  goToSlide,
}: Readonly<CarouselDotsProps>) {
  const activeDotIndex = paginationStartIndexes.reduce((closestIdx, stop, idx) => {
    const currentNormalized = currentIndex % itemsAmount;
    const prevClosest = paginationStartIndexes[closestIdx];
    return Math.abs(stop - currentNormalized) < Math.abs(prevClosest - currentNormalized)
      ? idx
      : closestIdx;
  }, 0);

  return paginationStartIndexes.length > 1 && (
    <div className="flex justify-center gap-1 mt-2">
      {paginationStartIndexes.map((stopIndex, dotIndex) => {
        const isActive = activeDotIndex === dotIndex;

        return (
          <button
            type="button"
            key={stopIndex}
            onClick={() => goToSlide(stopIndex)}
            className="flex h-6 w-6 items-center justify-center"
            aria-label={`Aller à la page ${dotIndex + 1} sur ${paginationStartIndexes.length}`}
            aria-current={isActive ? 'true' : undefined}
          >
            <span
              className={clsx('h-3 w-3 rounded-full transition-all duration-300', {
                'bg-primary': isActive,
                'bg-primary/40': !isActive,
              })}
            />
          </button>
        );
      })}
    </div>
  );
}
