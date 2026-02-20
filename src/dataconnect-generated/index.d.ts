import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Badge_Key {
  id: UUIDString;
  __typename?: 'Badge_Key';
}

export interface CreateNewUserData {
  user_insert: User_Key;
}

export interface CreateNewUserVariables {
  email: string;
  username: string;
}

export interface GetModuleData {
  modules: ({
    id: UUIDString;
    title: string;
    description: string;
  } & Module_Key)[];
}

export interface ListUserBadgesData {
  userBadges: ({
    badge?: {
      name: string;
      description: string;
      imageUrl: string;
    };
      earnedAt: TimestampString;
  })[];
}

export interface Module_Key {
  id: UUIDString;
  __typename?: 'Module_Key';
}

export interface Question_Key {
  id: UUIDString;
  __typename?: 'Question_Key';
}

export interface UpdateUserAvatarData {
  user_update?: User_Key | null;
}

export interface UpdateUserAvatarVariables {
  avatarUrl: string;
}

export interface UserBadge_Key {
  id: UUIDString;
  __typename?: 'UserBadge_Key';
}

export interface UserModuleProgress_Key {
  id: UUIDString;
  __typename?: 'UserModuleProgress_Key';
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateNewUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNewUserVariables): MutationRef<CreateNewUserData, CreateNewUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateNewUserVariables): MutationRef<CreateNewUserData, CreateNewUserVariables>;
  operationName: string;
}
export const createNewUserRef: CreateNewUserRef;

export function createNewUser(vars: CreateNewUserVariables): MutationPromise<CreateNewUserData, CreateNewUserVariables>;
export function createNewUser(dc: DataConnect, vars: CreateNewUserVariables): MutationPromise<CreateNewUserData, CreateNewUserVariables>;

interface GetModuleRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetModuleData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetModuleData, undefined>;
  operationName: string;
}
export const getModuleRef: GetModuleRef;

export function getModule(): QueryPromise<GetModuleData, undefined>;
export function getModule(dc: DataConnect): QueryPromise<GetModuleData, undefined>;

interface UpdateUserAvatarRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserAvatarVariables): MutationRef<UpdateUserAvatarData, UpdateUserAvatarVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateUserAvatarVariables): MutationRef<UpdateUserAvatarData, UpdateUserAvatarVariables>;
  operationName: string;
}
export const updateUserAvatarRef: UpdateUserAvatarRef;

export function updateUserAvatar(vars: UpdateUserAvatarVariables): MutationPromise<UpdateUserAvatarData, UpdateUserAvatarVariables>;
export function updateUserAvatar(dc: DataConnect, vars: UpdateUserAvatarVariables): MutationPromise<UpdateUserAvatarData, UpdateUserAvatarVariables>;

interface ListUserBadgesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUserBadgesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListUserBadgesData, undefined>;
  operationName: string;
}
export const listUserBadgesRef: ListUserBadgesRef;

export function listUserBadges(): QueryPromise<ListUserBadgesData, undefined>;
export function listUserBadges(dc: DataConnect): QueryPromise<ListUserBadgesData, undefined>;

