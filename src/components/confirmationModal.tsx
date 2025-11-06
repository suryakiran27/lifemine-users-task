import { Modal } from 'antd'
import { BiErrorCircle } from "react-icons/bi";

const ConfirmationModal = (props: confirmatioProps) => {
    const { isShow, onHide, message, okHandler } = props;

    const cancelhandler = () => {
        onHide()
    }

    const confirmationHandler = () => {
        okHandler();
        cancelhandler()
    }

    return (
        <div>
            <Modal
                open={isShow}
                onCancel={cancelhandler}
                onOk={confirmationHandler}
                title={<div className='flex items-center gap-1'> <BiErrorCircle /> Delete {message}</div>}
                footer={(_, { CancelBtn }) => (
                    <div className='flex justify-end gap-2'>
                        <CancelBtn />
                        <button className='' onClick={confirmationHandler}>Yes</button>
                    </div>
                )}
            >
                <div>Are you sure you want to delete this {message}?</div>
            </Modal>
        </div>
    )
}

export default ConfirmationModal;

type confirmatioProps = {
    isShow: boolean,
    onHide: () => void,
    message: string,
    okHandler: () => void
}