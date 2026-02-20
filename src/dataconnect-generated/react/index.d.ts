import { CreateNewUserData, CreateNewUserVariables, GetModuleData, UpdateUserAvatarData, UpdateUserAvatarVariables, ListUserBadgesData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateNewUser(options?: useDataConnectMutationOptions<CreateNewUserData, FirebaseError, CreateNewUserVariables>): UseDataConnectMutationResult<CreateNewUserData, CreateNewUserVariables>;
export function useCreateNewUser(dc: DataConnect, options?: useDataConnectMutationOptions<CreateNewUserData, FirebaseError, CreateNewUserVariables>): UseDataConnectMutationResult<CreateNewUserData, CreateNewUserVariables>;

export function useGetModule(options?: useDataConnectQueryOptions<GetModuleData>): UseDataConnectQueryResult<GetModuleData, undefined>;
export function useGetModule(dc: DataConnect, options?: useDataConnectQueryOptions<GetModuleData>): UseDataConnectQueryResult<GetModuleData, undefined>;

export function useUpdateUserAvatar(options?: useDataConnectMutationOptions<UpdateUserAvatarData, FirebaseError, UpdateUserAvatarVariables>): UseDataConnectMutationResult<UpdateUserAvatarData, UpdateUserAvatarVariables>;
export function useUpdateUserAvatar(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateUserAvatarData, FirebaseError, UpdateUserAvatarVariables>): UseDataConnectMutationResult<UpdateUserAvatarData, UpdateUserAvatarVariables>;

export function useListUserBadges(options?: useDataConnectQueryOptions<ListUserBadgesData>): UseDataConnectQueryResult<ListUserBadgesData, undefined>;
export function useListUserBadges(dc: DataConnect, options?: useDataConnectQueryOptions<ListUserBadgesData>): UseDataConnectQueryResult<ListUserBadgesData, undefined>;
