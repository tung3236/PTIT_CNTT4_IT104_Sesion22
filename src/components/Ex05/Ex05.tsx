import React from 'react'
import Alert from 'antd/es/alert/Alert'
export default function Ex05() {
  return (
    <div style={{width:"500px"}}>
      <Alert message="Thêm tài khoản thành công" type="success" showIcon closable/>
    <br />
    <Alert message="Thêm tài khoản thất bại" type="error" showIcon closable />
    <br />
    <Alert message="Tên không được để trống" type="warning" showIcon closable />
    <br />
    </div>
  )
}
