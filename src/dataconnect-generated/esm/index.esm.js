import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: '03-reacttemplate',
  location: 'us-east4'
};

export const createNewUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNewUser', inputVars);
}
createNewUserRef.operationName = 'CreateNewUser';

export function createNewUser(dcOrVars, vars) {
  return executeMutation(createNewUserRef(dcOrVars, vars));
}

export const getModuleRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetModule');
}
getModuleRef.operationName = 'GetModule';

export function getModule(dc) {
  return executeQuery(getModuleRef(dc));
}

export const updateUserAvatarRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateUserAvatar', inputVars);
}
updateUserAvatarRef.operationName = 'UpdateUserAvatar';

export function updateUserAvatar(dcOrVars, vars) {
  return executeMutation(updateUserAvatarRef(dcOrVars, vars));
}

export const listUserBadgesRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListUserBadges');
}
listUserBadgesRef.operationName = 'ListUserBadges';

export function listUserBadges(dc) {
  return executeQuery(listUserBadgesRef(dc));
}

