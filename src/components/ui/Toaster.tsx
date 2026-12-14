import { useState, useEffect, type ReactElement } from 'react';
import clsx from 'clsx';
import CheckCircleOutlined from '@mui/icons-material/CheckCircleOutlined';
import CancelOutlined from '@mui/icons-material/CancelOutlined';
import InfoOutlined from '@mui/icons-material/InfoOutlined';
import CloseIcon from '@mui/icons-material/Close';

export enum ToasterType {
  SUCCESS = 'success',
  ERROR = 'error',
  INFO = 'info',
}

interface ToasterProps {
  message: ReactElement | string;
  type: ToasterType;
  visibilityDuration?: number; // In seconds
}

const iconsMaps: Record<ToasterType, ReactElement> = {
  [ToasterType.SUCCESS]: <CheckCircleOutlined />,
  [ToasterType.ERROR]: <CancelOutlined />,
  [ToasterType.INFO]: <InfoOutlined />,
};

export function Toaster({ message, type, visibilityDuration = 8 }: Readonly<ToasterProps>) {
  const [isEntering, setIsEntering] = useState<boolean>(true);
  const [isLeaving, setIsLeaving] = useState<boolean>(false);
  const [isGone, setIsGone] = useState<boolean>(false);

  useEffect(() => {
    const enterTimeout = setTimeout(() => setIsEntering(false), 50);
    const leaveTimeout = setTimeout(() => setIsLeaving(true), visibilityDuration * 1000);

    return () => {
      clearTimeout(enterTimeout);
      clearTimeout(leaveTimeout);
    };
  }, [visibilityDuration]);

  useEffect(() => {
    if (!isLeaving) return;

    const goneTimeout = setTimeout(() => setIsGone(true), 300);
    return () => clearTimeout(goneTimeout);
  }, [isLeaving]);

  if (isGone) return null;

  const Wrapper = type === ToasterType.ERROR ? 'div' : 'output';

  return (
    <Wrapper role={type === ToasterType.ERROR ? 'alert' : undefined} className={clsx('fixed bottom-6 left-1/2 transform -translate-x-1/2 flex w-fit gap-2.5 items-center px-5 py-2.5 border rounded-lg transition-all duration-300 ease-out z-50', {
      'border-error bg-error/20 text-error': type === ToasterType.ERROR,
      'border-success bg-success/20 text-success': type === ToasterType.SUCCESS,
      'border-primary bg-primary/20 text-primary': type === ToasterType.INFO,
      'translate-y-24 opacity-0': isEntering || isLeaving,
      'translate-y-0 opacity-100': !isEntering && !isLeaving,
    })}>
      {iconsMaps[type]}
      <div className="flex flex-col">
        {message}
      </div>
      <button
        type="button"
        onClick={() => setIsLeaving(true)}
        aria-label="Fermer la notification"
        className="cursor-pointer"
      >
        <CloseIcon fontSize="small" />
      </button>
    </Wrapper>
  );
}
