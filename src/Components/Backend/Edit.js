import { useBlockProps } from '@wordpress/block-editor';
// import { withSelect } from '@wordpress/data';
import Style from '../Common/Style';
import DraggableBackend from './DraggableBackend';
import Settings from './Settings/Settings';
import { withDispatch } from '@wordpress/data';
import { updateAttributes } from '../../../../bpl-tools/utils/functions';

const Edit = props => {
	const { attributes, setAttributes, clientId, isSelected, selectBlock } = props;
	
	const updateObj = updateAttributes(attributes, setAttributes);
	return <>
		<Settings {...{ attributes, setAttributes, updateObj }} />

		<div {...useBlockProps({ draggable: false })}
			onClick={() => selectBlock(clientId)}
		>
			<Style attributes={attributes} id={`block-${clientId}`} isBackend={true} />
			<div>
			<DraggableBackend attributes={attributes} setAttributes={setAttributes} isSelected={isSelected} />
			</div>
		</div>
	</>;
}

// export default withSelect((dispatch, ownProps) => {
// 	return {
// 		selectBlock: () => {
// 			dispatch('core/block-editor').selectBlock(ownProps.clientId);
// 		}
// 	}
// })(Edit)
export default withDispatch((dispatch, ownProps) => {
	return {
		selectBlock: () => {
			dispatch('core/block-editor').selectBlock(ownProps.clientId);
		}
	};
})(Edit);
