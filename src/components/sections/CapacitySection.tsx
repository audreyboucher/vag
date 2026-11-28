import { Section, Variant } from '@/components/Section';
import { Carousel } from '@/components/Carousel/Carousel';
import { CapacityItem } from '@/components/CapacityItem';
import people from '@/assets/images/icons/people.svg';
import waffle from '@/assets/images/icons/waffle.svg';
import bicycle from '@/assets/images/icons/bike.svg';

const imagesMap = import.meta.glob<string>('@/assets/images/illustration/capacity_carrousel/*.{png,jpg,jpeg}', {
  eager: true,
  import: 'default',
});

export function CapacitySection() {
  return (
    <Section anchor="capacity" variant={Variant.LIGHT} containerClassName="flex items-center">
      <div className="flex flex-col gap-25">
        <h2 className="text-primary">Le vélo à gaufres pour qui ?</h2>

        <article className="flex justify-between">
          <CapacityItem title="Nombre de personnes">
            <>
              <div>
                <img src={people} alt="" />
                <p><span>35</span> à <span>250</span><br /> personnes</p>
              </div>
            </>
          </CapacityItem>

          <CapacityItem title="Capacité de service">
            <>
              <div>
                <div>
                  <img src={waffle} alt="" />
                  <img src={waffle} alt="" />
                  <img src={waffle} alt="" />
                </div>
                <p><span>250</span><br /> gaufres au sucre /heure</p>
              </div>
              <span>ou</span>
              <div>
                <div>
                  <img src={waffle} alt="" />
                  <img src={waffle} alt="" />
                  <img src={waffle} alt="" />
                </div>
                <p><span>200</span><br /> gaufres fourrées /heure</p>
              </div>
            </>
          </CapacityItem>

          <CapacityItem title="Matériel">
            <>
              <div>
                <div>
                  <img src={bicycle} alt="" />
                  <img src={bicycle} alt="" />
                </div>
                <p><span>2</span><br /> vélos à gaufres</p>
              </div>
              <span>+</span>
              <div>
                <div>
                  <img src={waffle} alt="" />
                  <img src={waffle} alt="" />
                  <img src={waffle} alt="" />
                  <img src={waffle} alt="" />
                  <img src={waffle} alt="" />
                  <img src={waffle} alt="" />
                </div>
                <p><span>6</span><br /> gaufriers</p>
              </div>
            </>
          </CapacityItem>
        </article>

        <Carousel pictures={Object.values(imagesMap)} />
      </div>
    </Section>
  );
}
