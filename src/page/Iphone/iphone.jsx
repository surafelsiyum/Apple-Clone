import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // use react-router-dom for browser routing

function Iphone() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getIphones = async () => {
      try {
        const response = await fetch("/product.json");
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Error fetching iPhone data:", error);
      }
    };
    getIphones();
  }, []);

  let flip = true;

  return (
    <div>
      <section className="internal-page-wrapper">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-12 mt-5 pt-5">
              <h1 className="font-weight-bold">iPhones</h1>
              <div className="brief-description mb-5">
                The best for the brightest.
              </div>
            </div>
          </div>
        </div>
      </section>

      {products?.map((singleProduct) => {
        const {
          product_id,
          product_name,
          product_img,
          product_brief_description,
          starting_price,
          price_range,
          product_url,
        } = singleProduct;

        // Route-friendly URL
        let productPage = `/iphone/${product_url}`;

        let order1 = 1;
        let order2 = 2;
        if (flip) {
          order1 = 2;
          order2 = 1;
          flip = !flip;
        } else {
          flip = !flip;
        }

        return (
          <div
            key={product_id}
            className="row justify-content-center text-center product-holder h-100"
          >
            <div className={`col-sm-12 col-md-6 my-auto order-${order1}`}>
              <div className="product-title">{product_name}</div>
              <div className="product-brief publish">
                {product_brief_description}
              </div>
              <div className="starting-price publish">{`Starting at ${starting_price}`}</div>
              <div className="monthly-price publish">{price_range}</div>
              <div className="links-wrapper">
                <ul>
                  <li>
                    <Link to={productPage}>Learn more</Link> {/* Fixed */}
                  </li>
                </ul>
              </div>
            </div>

            <div className={`col-sm-12 col-md-6 order-${order2}`}>
              <div className="product-image">
                <img src={product_img} alt={product_name} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Iphone;
