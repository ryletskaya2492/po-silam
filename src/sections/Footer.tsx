import { asset } from "../assets";
import { FlipGlyph } from "../interactions/FlipGlyph";

import "./Footer.css";

const imgRectangle37 = asset("imgRectangle37.webp");
const imgVector100 = asset("imgVector100.svg");
const imgVector222 = asset("imgVector222.svg");
const imgVector223 = asset("imgVector223.svg");

export function Footer() {
  return (
    <footer className="design-section" id="kontakty" aria-label="Контакты">
        <p className="footer-layer-1" data-node-id="1096:17932">ВАМ ПО СИ<FlipGlyph>Л</FlipGlyph>АМ</p>
        <div className="footer-layer-3" data-node-id="1096:17938">
          <div className="footer-layer-4">
            <img alt="" loading="lazy" className="footer-layer-5" src={imgRectangle37} />
          </div>
        </div>
        <div className="footer-layer-6" data-node-id="1098:270" data-name="Авторы — Auto Layout">
          <p className="footer-layer-7" data-node-id="1096:17939">
            Выполнила: Рылецкая Анна
          </p>
          <p className="footer-layer-8" data-node-id="1096:17940">
            Куратор: Ноздрин Федор
          </p>
        </div>
        <div className="footer-layer-9" data-node-id="1098:271" data-name="Школа и год — Auto Layout">
          <p className="footer-layer-10" data-node-id="1096:17941">
            hse art and design
          </p>
          <p className="footer-layer-11" data-node-id="1096:17942">
            2026
          </p>
        </div>
        <div className="footer-layer-12" data-node-id="1098:272" data-name="Контакты — Auto Layout">
          <p className="footer-layer-13" data-node-id="1096:17943">
            ВКОНТАКТЕ
          </p>
          <p className="footer-layer-14" data-node-id="1096:17944">
            ДЗЕН
          </p>
        </div>
        <div className="footer-layer-15" data-node-id="1096:17945">
          <div className="footer-layer-16">
            <div className="footer-layer-17">
              <div className="footer-layer-18">
                <img alt="" className="footer-layer-19" src={imgVector100} />
              </div>
            </div>
          </div>
        </div>
        <div className="footer-layer-20" data-node-id="1096:17946">
          <div className="footer-layer-21">
            <div className="footer-layer-22">
              <div className="footer-layer-23">
                <img alt="" className="footer-layer-24" src={imgVector100} />
              </div>
            </div>
          </div>
        </div>
        <div className="footer-layer-25" data-node-id="1096:17947">
          <div className="footer-layer-26">
            <img alt="" className="footer-layer-27" src={imgVector222} />
          </div>
        </div>
        <div className="footer-layer-28" data-node-id="1096:17948">
          <div className="footer-layer-29">
            <img alt="" className="footer-layer-30" src={imgVector223} />
          </div>
        </div>
        <p className="footer-layer-33" data-node-id="1096:17950">
          АМ
        </p>
    </footer>
  );
}
