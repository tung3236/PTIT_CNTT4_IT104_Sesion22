import React from 'react'
import { Button } from 'antd';
export default function Ex01() {
  return (
    <div style={{display:"flex", gap: 10}}>
    <Button type="primary">Lưu</Button>
      <Button type="default" style={{backgroundColor:'#69737c', color:"#ffffff"}}>Hủy</Button>
      <Button type="dashed" style={{backgroundColor:'#188655', color:"#ffffffff"}}>Thành công</Button>
      <Button type="text" style={{backgroundColor:'#fdc109', color:'#ffffff'}}>Cảnh báo</Button>
      <Button type="text" style={{backgroundColor:'red', color:'#ffffff'}}>Báo lỗi</Button>
      <Button type="text" style={{backgroundColor:'#08ccf4', color:'#ffffff'}}>Thông tin</Button>
      <Button type="link" href="" target="_blank" style={{textDecoration:"underline"}}>Link</Button>
    </div>
  )
}




