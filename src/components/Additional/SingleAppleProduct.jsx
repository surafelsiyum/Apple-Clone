import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"; // make sure it's react-router-dom
import Four04 from "../../page/Four04/Four04";

const SingleAppleProduct = () => {
  const { url } = useParams(); // match the :url parameters from the route
  const [singleProduct, setSingleProduct] = useState(null);

  useEffect(() => {
    const getSingleProduct = async () => {
      try {
        const response = await fetch("/product.json"); // static JSON in public folder
        const data = await response.json();

        // find product by the last part of product_url
        const product = data.products.find(
          (item) => item.product_url.split("/").pop() === url
        );

        setSingleProduct(product || null);
      } catch (error) {
        console.error("Error fetching single product data:", error);
      }
    };

    getSingleProduct();
  }, [url]);

  if (!singleProduct) return <Four04 />;

  return (
    <div>
      <section className="internal-page-wrapper">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-12 mt-5 pt-5">
              <div className="title-wraper font-weight-bold">
                {singleProduct.product_name}
              </div>
              <div className="brief-description">
                {singleProduct.product_brief_description}
              </div>
            </div>
          </div>

          <div className="row justify-content-center text-center product-holder h-100 m-5">
            <div className={`col-sm-12 col-md-6 my-auto`}>
              <div className="starting-price publish">
                {`Starting at ${singleProduct.starting_price}`}
              </div>
              <div className="monthly-price publish">
                {singleProduct.price_range}
              </div>
              <div className="product-details publish">
                {singleProduct.product_description}
              </div>
              <div className="links-wrapper mt-3">
                <a
                  href={singleProduct.product_link}
                  target="_blank"
                  rel="noreferrer"
                >
                  Buy Now
                </a>
              </div>
            </div>

            <div className={`col-sm-12 col-md-6`}>
              <div className="prodict-image">
                <img
                  src={singleProduct.product_img}
                  alt={singleProduct.product_name}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SingleAppleProduct;
