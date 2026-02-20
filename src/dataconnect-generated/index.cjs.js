const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: '03-reacttemplate',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createNewUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNewUser', inputVars);
}
createNewUserRef.operationName = 'CreateNewUser';
exports.createNewUserRef = createNewUserRef;

exports.createNewUser = function createNewUser(dcOrVars, vars) {
  return executeMutation(createNewUserRef(dcOrVars, vars));
};

const getModuleRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetModule');
}
getModuleRef.operationName = 'GetModule';
exports.getModuleRef = getModuleRef;

exports.getModule = function getModule(dc) {
  return executeQuery(getModuleRef(dc));
};

const updateUserAvatarRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateUserAvatar', inputVars);
}
updateUserAvatarRef.operationName = 'UpdateUserAvatar';
exports.updateUserAvatarRef = updateUserAvatarRef;

exports.updateUserAvatar = function updateUserAvatar(dcOrVars, vars) {
  return executeMutation(updateUserAvatarRef(dcOrVars, vars));
};

const listUserBadgesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListUserBadges');
}
listUserBadgesRef.operationName = 'ListUserBadges';
exports.listUserBadgesRef = listUserBadgesRef;

exports.listUserBadges = function listUserBadges(dc) {
  return executeQuery(listUserBadgesRef(dc));
};
