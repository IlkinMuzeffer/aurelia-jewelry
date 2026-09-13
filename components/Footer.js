export default function Footer() {
  return (
    <footer>
      <div className="container footer-grid d-flex flex-wrap justify-content-between gap-4">
        <div className="footer-col" style={{ maxWidth: 280 }}>
          <h4>АВРЕЛИЯ</h4>
          <p style={{ lineHeight: 1.8 }}>
            Ювелирный дом, работающий с 2014 года. Ручная сборка, авторские эскизы,
            сертификат на каждый камень.
          </p>
        </div>
        <div className="footer-col">
          <h4>Покупателям</h4>
          <a href="#">Доставка и оплата</a>
          <a href="#">Гарантия и возврат</a>
          <a href="#">Уход за украшениями</a>
          <a href="#">Размерная сетка</a>
        </div>
        <div className="footer-col">
          <h4>Контакты</h4>
          <p>+7 (495) 000-00-00</p>
          <p>hello@aurelia-jewelry.ru</p>
          <p>Москва, Столешников пер., 5</p>
        </div>
      </div>
      <div className="container footer-bottom text-center">© 2026 АВРЕЛИЯ. Все права защищены.</div>
    </footer>
  );
}
