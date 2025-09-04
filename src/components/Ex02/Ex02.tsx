import React from 'react'
import { Input, } from 'antd'
export default function Ex02() {
  return (
    <div style={{width:'500px'}}>
    <Input size="large" placeholder="Input cỡ lớn" />
    <br />
    <br />
    <Input placeholder="Input trung bình"  />
    <br />
    <br />
    <Input size="small" placeholder="Input cỡ nhỏ"  />
    </div>
  )
}
