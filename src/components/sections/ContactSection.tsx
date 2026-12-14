import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { EMAIL_ADDRESS } from '@/utils/constants';
import { Section, Variant } from '@/components/Section';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Toaster, ToasterType } from '@/components/ui/Toaster';
import foodbike from '@/assets/images/icons/foodbike.svg';
import hearthands from '@/assets/images/icons/heart-hands.svg';
import waffle from '@/assets/images/icons/waffle.svg';

interface Inputs {
  name: string;
  email: string;
  message: string;
}

enum FormStatus {
  IDLE = 'idle',
  LOADING = 'loading',
  SUCCESS = 'success',
  ERROR = 'error',
}

export function ContactSection() {
  const [status, setStatus] = useState<FormStatus>(FormStatus.IDLE);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>({
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setStatus(FormStatus.LOADING);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          Object.fromEntries(
            Object.entries(data).map(([key, value]) => [key, value.trim()])
          )
        ),
      });

      if (!res.ok) throw new Error('Submission failed');

      setStatus(FormStatus.SUCCESS);

      setTimeout(() =>
        setStatus((tmp) => tmp === FormStatus.SUCCESS ? FormStatus.IDLE : tmp),
      10000);

      reset();
    } catch (err) {
      console.error(err);
      setStatus(FormStatus.ERROR);
    }
  };

  return (
    <Section anchor="contact" aria-labelledby="contact-title" variant={Variant.DARK} containerClassName="flex items-center">
      <div className="flex flex-col gap-7.5 w-full">
        <h2 id="contact-title" className="text-primary-dark">Contact</h2>
        <div className="flex flex-col gap-2.5">
          <h3>Un événement ? Un projet ?</h3>
          <p>Vous pouvez nous contacter par mail à l'adresse <a href={`mailto:${EMAIL_ADDRESS}`} className="text-primary underline">{EMAIL_ADDRESS}</a> ou via le formulaire suivant :</p>
        </div>

        <div className="flex justify-between items-center w-full">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col items-stretch gap-3.75 w-full lg:max-w-133.75">
            <p className="text-sm">Tous les champs sont obligatoires.</p>
            <div className="flex not-lg:flex-col gap-3.75 w-full *:flex-1 *:min-w-0">
              <Input
                label="Nom"
                autoComplete="name"
                aria-required="true"
                {...register('name', {
                  required: 'Veuillez renseigner votre nom',
                setValueAs: (value: string) => value.trim(),
                  minLength: { value: 3, message: 'Le nom doit contenir au moins 3 caractères' }
                })}
                error={errors.name?.message}
              />
              <Input
                type="email"
                label="Adresse email"
                autoComplete="email"
                aria-required="true"
                {...register('email', {
                  required: 'Veuillez renseigner votre email',
                setValueAs: (value: string) => value.trim(),
                  pattern: { value: /^[^\s@]+@(?:[^\s@.]+\.)+[^\s@.]{2,}$/i, message: 'Format d\'email invalide' }
                })}
                error={errors.email?.message}
              />
            </div>

            <Input
              type="textarea"
              label="Votre message"
              aria-required="true"
              {...register('message', {
                required: 'Veuillez renseigner votre message',
                setValueAs: (value: string) => value.trim(),
                minLength: { value: 20, message: 'Le message doit contenir au moins 20 caractères' }
              })}
              error={errors.message?.message}
            />

            <Button
              type="submit"
              variant="primary"
              className="self-start"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Envoi...' : 'Envoyer'}
            </Button>

            {status === FormStatus.SUCCESS && (
              <Toaster
                message={
                  <>
                    <span>Message envoyé avec succès</span>
                    <span>Vous recevrez une réponse sous peu</span>
                  </>
                }
                type={ToasterType.SUCCESS}
              />
            )}

            {status === FormStatus.ERROR && (
              <Toaster
                message={
                  <>
                    <span>Une erreur est survenue</span>
                    <span>Veuillez réessayer plus tard</span>
                  </>
                }
                type={ToasterType.ERROR}
              />
            )}
          </form>

          <div role="img" aria-label="Foodbike plus amour égale gaufre" className="flex items-center gap-header [&>img]:h-25 [&>span]:text-5xl [&>span]:font-title not-lg:hidden">
            <img src={foodbike} alt="" />
            <span>+</span>
            <img src={hearthands} alt="" />
            <span>=</span>
            <img src={waffle} alt="" />
          </div>
        </div>
      </div>
    </Section>
  );
}
