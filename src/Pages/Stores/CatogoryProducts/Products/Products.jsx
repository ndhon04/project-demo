import {
  Card,
  CardBody,
  CardText,
  CardTitle,
  Col,
  Container,
  Row,
} from "reactstrap";
import "./Products.scss";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { USDollar } from "../../../../utils/convert";

Products.propTypes = {
  products: PropTypes.array,
};

Products.defaultProps = {
  products: [],
};

export default function Products({ products }) {
  return (
    <div className="products">
      <Container>
        <Row>
          {products?.map((item) => {
            return (
              <Col md="6" lg="4" sm="12" className="box-card" key={item.id}>
                <Card
                  style={{
                    width: "100%",
                    height: "100%",
                    border: "none",
                  }}
                >
                  <Link
                    to={`/categories/products/${item.id}`}
                    style={{ textDecoration: "none" }}
                  >
                    <img
                      alt="productModelCar"
                      src={
                        import.meta.env.VITE_URL +
                        item.attributes.Image.data.attributes.url
                      }
                    />
                  </Link>
                  <CardBody>
                    <Link>
                      <CardTitle tag="h5">{item.attributes.Name}</CardTitle>
                    </Link>
                    <CardText>
                      {USDollar.format(item.attributes.Price)}
                    </CardText>
                  </CardBody>
                </Card>
              </Col>
            );
          })}
        </Row>
      </Container>
    </div>
  );
}
