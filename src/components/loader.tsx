import React from 'react';
import { Flex, Spin } from 'antd';

const contentStyle: React.CSSProperties = {
    padding: 50,
    borderRadius: 4,
    marginTop: "100px",
};

const Loader = () => {
    return (
        <div style={contentStyle}>
            <Flex vertical>
                <Spin tip="Loading..." size="large" />
            </Flex>
        </div>
    )
}

export default Loader;