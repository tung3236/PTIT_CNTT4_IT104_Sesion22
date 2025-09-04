import React from "react";
import Table from "react-bootstrap/Table";
import Button from 'react-bootstrap/Button';
export default function Ex09() {
  return (
    <div>
      <Table responsive="sm">
        <thead>
          <tr>
            <th>STT</th>
            <th>Họ và tên</th>
            <th>Giới tính</th>
            <th>Ngày sinh</th>
            <th>Email</th>
            <th>Địa chỉ</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Nguyễn Văn A</td>
            <td>Nam</td>
            <td>13/01</td>
            <td>A@gmail.com</td>
            <td>Hà Nội</td>
            <td     >
              <Button variant="warning">Sửa</Button>
              <Button variant="danger">Xóa</Button>
            </td>
          </tr>
          <tr>
            <td>1</td>
            <td>Nguyễn Văn A</td>
            <td>Nam</td>
            <td>13/01</td>
            <td>A@gmail.com</td>
            <td>Hà Nội</td>
            <td     >
              <Button variant="warning">Sửa</Button>
              <Button variant="danger">Xóa</Button>
            </td>
          </tr>
          <tr>
            <td>1</td>
            <td>Nguyễn Văn A</td>
            <td>Nam</td>
            <td>13/01</td>
            <td>A@gmail.com</td>
            <td>Hà Nội</td>
            <td     >
              <Button variant="warning">Sửa</Button>
              <Button variant="danger">Xóa</Button>
            </td>
          </tr>
          <tr>
            <td>1</td>
            <td>Nguyễn Văn A</td>
            <td>Nam</td>
            <td>13/01</td>
            <td>A@gmail.com</td>
            <td>Hà Nội</td>
            <td     >
              <Button variant="warning">Sửa</Button>
              <Button variant="danger">Xóa</Button>
            </td>
          </tr>
          <tr>
            <td>1</td>
            <td>Nguyễn Văn A</td>
            <td>Nam</td>
            <td>13/01</td>
            <td>A@gmail.com</td>
            <td>Hà Nội</td>
            <td     >
              <Button variant="warning">Sửa</Button>
              <Button variant="danger">Xóa</Button>
            </td>
          </tr>
        </tbody>
      </Table>
    </div>
  );
}
