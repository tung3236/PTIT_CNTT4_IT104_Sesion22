import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../index.css"

export default function Ex3() {
  return (
    <div className="flex  m-20 gap-5">
   
        <Card style={{ width: "18rem" }}>
        <Card.Img
          variant="top"
          src="https://thanhcongcomputer.vn/wp-content/uploads/2020/04/muamaytinhcu3.jpg"
        />
        <Card.Body>
          <Card.Title>MacBook Air 2018</Card.Title>
          <Card.Text>
            The reason I am selling the machine is because it is too much power
            for what I need
          </Card.Text>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Button variant="primary">Xem chi tiết</Button>
            <div className="p-2">30.000.000 đ</div>
          </div>
        </Card.Body>
      </Card>
      <Card style={{ width: "18rem" }}>
        <Card.Img
          variant="top"
          src="https://duyhungpc.com/uploads/files/362243160_3471541223093891_8089123633173389468_n.jpg"
        />
        <Card.Body>
          <Card.Title>MacBook Pro 2019</Card.Title>
          <Card.Text>
            he reason I am selling the machine is because it is too much power
            for what I need.
          </Card.Text>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Button variant="primary">Xem chi tiết</Button>
            <div className="p-2">30.000.000 đ</div>
          </div>
        </Card.Body>
      </Card>
      
    </div>
  );
}