import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import AlternateEmailOutlinedIcon from '@mui/icons-material/AlternateEmailOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import { Tooltip, type TooltipProps } from '@/components/ui/Tooltip';

export interface Provider {
  name: string;
  location: string;
  link: string;
  email: string;
}

interface ProviderTooltipProps extends Omit<TooltipProps, 'content'> {
  provider: Provider;
}

export function ProviderTooltip({
  provider: { name, location, link, email },
  ...props
}: Readonly<ProviderTooltipProps>) {
  return (
    <Tooltip
      content={
        <div className="flex flex-col gap-2.5">
          <h4>{name}</h4>
          
          <div className="flex flex-col gap-1.25 *:flex *:items-center *:gap-1.25">
            <p>
              <LocationOnOutlinedIcon />
              {location}
            </p>
            <a className="underline" href={link} target="_blank" rel="noopener noreferrer">
              <AlternateEmailOutlinedIcon />
              {new URL(link).hostname}
              <span className="sr-only"> (nouvelle fenêtre)</span>
            </a>
            <a className="underline" href={`mailto:${email}`}>
              <EmailOutlinedIcon />
              {email}
            </a>
          </div>
        </div>
      }
      {...props}
    />
  );
}
