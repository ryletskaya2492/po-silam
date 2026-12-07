import { asset } from "../assets";
import { StepCards } from "../interactions/StepCards";
import "./Steps.css";

const imgRectangle584 = asset("imgRectangle584.webp");
const imgVector198 = asset("imgVector198.svg");
const imgVector203 = asset("imgVector203.svg");
const imgIconsIcon = asset("imgIconsIcon.svg");

export function Steps() {
  return (
    <section className="design-section" id="kak-rabotaem" aria-label="Как это работает">
        <p className="steps-layer-1" data-node-id="1096:18029">
          как
        </p>
        <p className="steps-layer-2" data-node-id="1096:18030">
          это
        </p>
        <div className="steps-layer-3" data-node-id="1096:18032">
          <div className="steps-layer-4">
            <div className="steps-layer-5">
              <div className="steps-layer-6">
                <img alt="" className="steps-layer-7" src={imgVector198} />
              </div>
            </div>
          </div>
        </div>
        <div className="steps-layer-8" data-node-id="1096:18033">
          <div className="steps-layer-9">
            <img alt="" className="steps-layer-10" src={imgVector203} />
          </div>
        </div>
        <p className="step-label">работает</p>
        <StepCards><StartPreview /></StepCards>
    </section>
  );
}

function StartPreview() {
  return (
    <span className="steps-layer-11" data-node-id="1096:18049">
      <span className="steps-layer-12" data-node-id="1096:18050">
        <span className="steps-layer-13">
          <img alt="" loading="lazy" className="steps-layer-14" src={imgRectangle584} />
        </span>
      </span>
      <span className="steps-layer-15" data-node-id="1098:273" data-name="Описание карточки — Auto Layout">
        <span className="steps-layer-16" data-node-id="1096:18051" style={{ fontVariationSettings: '"wdth" 100' }}>
          <span className="steps-layer-17">Большой теннис</span>
        </span>
        <span className="steps-layer-18" data-node-id="1096:18052" style={{ fontVariationSettings: '"wdth" 100' }}>
          <span className="steps-layer-19">Клуб «Раменки»</span>
        </span>
      </span>
      <span className="steps-layer-20" data-node-id="1096:18053">
        <span className="steps-layer-21" data-node-id="1096:18054" style={{ fontVariationSettings: '"wdth" 100' }}>
          <span className="steps-layer-22">Без ракетки</span>
        </span>
      </span>
      <span className="steps-layer-23" data-node-id="1096:18055">
        <span className="steps-layer-24" data-node-id="1096:18056" style={{ fontVariationSettings: '"wdth" 100' }}>
          <span className="steps-layer-25">Можно одному</span>
        </span>
      </span>
      <span className="steps-layer-26" data-node-id="1096:18057" data-name="Share">
        <span className="steps-layer-27" data-node-id="I1096:18057;35821:403" data-name="Icons/icon">
          <img alt="" className="steps-layer-28" src={imgIconsIcon} />
        </span>
      </span>
      <span className="steps-layer-29" data-node-id="1096:18058" data-name="Rating">
        <span className="steps-layer-30" data-node-id="1096:18059" style={{ fontVariationSettings: '"wdth" 100' }}>
          <span className="steps-layer-31">5.0</span>
        </span>
      </span>
    </span>
  );
}
