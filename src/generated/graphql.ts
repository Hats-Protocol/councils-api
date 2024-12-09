import { GraphQLResolveInfo } from 'graphql';
import { Organization, Council, User, CouncilCreationForm } from '@prisma/client';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Council = {
  __typename?: 'Council';
  chain?: Maybe<Scalars['Int']['output']>;
  creationForm?: Maybe<CouncilCreationForm>;
  deployed: Scalars['Boolean']['output'];
  hsg?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  membersCriteriaModule?: Maybe<Scalars['String']['output']>;
  membersSelectionModule?: Maybe<Scalars['String']['output']>;
  organization: Organization;
  treeId?: Maybe<Scalars['Int']['output']>;
};

export type CouncilCreationForm = {
  __typename?: 'CouncilCreationForm';
  admins: Array<User>;
  agreement?: Maybe<Scalars['String']['output']>;
  agreementAdmins: Array<User>;
  chain?: Maybe<Scalars['Int']['output']>;
  collaborators: Array<Scalars['String']['output']>;
  complianceAdmins: Array<User>;
  council?: Maybe<Council>;
  councilDescription?: Maybe<Scalars['String']['output']>;
  councilName?: Maybe<Scalars['String']['output']>;
  creator?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  maxCouncilMembers?: Maybe<Scalars['Int']['output']>;
  memberRequirements?: Maybe<MemberRequirements>;
  members: Array<User>;
  membersSelectionType?: Maybe<MemberSelectionType>;
  organizationName?: Maybe<Scalars['String']['output']>;
  thresholdMin?: Maybe<Scalars['Int']['output']>;
  thresholdTarget?: Maybe<Scalars['Int']['output']>;
  thresholdType?: Maybe<ThresholdType>;
};

export type MemberRequirements = {
  __typename?: 'MemberRequirements';
  holdTokens: Scalars['Boolean']['output'];
  passCompliance: Scalars['Boolean']['output'];
  signAgreement: Scalars['Boolean']['output'];
};

export type MemberRequirementsInput = {
  holdTokens: Scalars['Boolean']['input'];
  passCompliance: Scalars['Boolean']['input'];
  signAgreement: Scalars['Boolean']['input'];
};

export enum MemberSelectionType {
  Allowlist = 'ALLOWLIST',
  Election = 'ELECTION'
}

export type Mutation = {
  __typename?: 'Mutation';
  createCouncil: Council;
  createCouncilCreationForm: CouncilCreationForm;
  createOrganization: Organization;
  createUser: User;
  updateCouncil: Council;
  updateCouncilCreationForm: CouncilCreationForm;
  updateOrganization: Organization;
  updateUser: User;
};


export type MutationCreateCouncilArgs = {
  chain?: InputMaybe<Scalars['Int']['input']>;
  deployed: Scalars['Boolean']['input'];
  hsg?: InputMaybe<Scalars['String']['input']>;
  membersCriteriaModule?: InputMaybe<Scalars['String']['input']>;
  membersSelectionModule?: InputMaybe<Scalars['String']['input']>;
  organizationId: Scalars['ID']['input'];
  treeId?: InputMaybe<Scalars['Int']['input']>;
};


export type MutationCreateCouncilCreationFormArgs = {
  admins?: InputMaybe<Array<UserInput>>;
  agreement?: InputMaybe<Scalars['String']['input']>;
  agreementAdmins?: InputMaybe<Array<UserInput>>;
  chain?: InputMaybe<Scalars['Int']['input']>;
  collaborators?: InputMaybe<Array<Scalars['String']['input']>>;
  complianceAdmins?: InputMaybe<Array<UserInput>>;
  councilDescription?: InputMaybe<Scalars['String']['input']>;
  councilName?: InputMaybe<Scalars['String']['input']>;
  creator?: InputMaybe<Scalars['String']['input']>;
  maxCouncilMembers?: InputMaybe<Scalars['Int']['input']>;
  memberRequirements?: InputMaybe<MemberRequirementsInput>;
  members?: InputMaybe<Array<UserInput>>;
  membersSelectionType?: InputMaybe<MemberSelectionType>;
  organizationName?: InputMaybe<Scalars['String']['input']>;
  thresholdMin?: InputMaybe<Scalars['Int']['input']>;
  thresholdTarget?: InputMaybe<Scalars['Int']['input']>;
  thresholdType?: InputMaybe<ThresholdType>;
};


export type MutationCreateOrganizationArgs = {
  name: Scalars['String']['input'];
};


export type MutationCreateUserArgs = {
  address: Scalars['String']['input'];
  email: Scalars['String']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUpdateCouncilArgs = {
  chain?: InputMaybe<Scalars['Int']['input']>;
  deployed: Scalars['Boolean']['input'];
  hsg?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  membersCriteriaModule?: InputMaybe<Scalars['String']['input']>;
  membersSelectionModule?: InputMaybe<Scalars['String']['input']>;
  treeId?: InputMaybe<Scalars['Int']['input']>;
};


export type MutationUpdateCouncilCreationFormArgs = {
  admins?: InputMaybe<Array<UserInput>>;
  agreement?: InputMaybe<Scalars['String']['input']>;
  agreementAdmins?: InputMaybe<Array<UserInput>>;
  chain?: InputMaybe<Scalars['Int']['input']>;
  collaborators?: InputMaybe<Array<Scalars['String']['input']>>;
  complianceAdmins?: InputMaybe<Array<UserInput>>;
  councilDescription?: InputMaybe<Scalars['String']['input']>;
  councilName?: InputMaybe<Scalars['String']['input']>;
  creator?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  maxCouncilMembers?: InputMaybe<Scalars['Int']['input']>;
  memberRequirements?: InputMaybe<MemberRequirementsInput>;
  members?: InputMaybe<Array<UserInput>>;
  membersSelectionType?: InputMaybe<MemberSelectionType>;
  organizationName?: InputMaybe<Scalars['String']['input']>;
  thresholdMin?: InputMaybe<Scalars['Int']['input']>;
  thresholdTarget?: InputMaybe<Scalars['Int']['input']>;
  thresholdType?: InputMaybe<ThresholdType>;
};


export type MutationUpdateOrganizationArgs = {
  id: Scalars['ID']['input'];
  name: Scalars['String']['input'];
};


export type MutationUpdateUserArgs = {
  address?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
};

export type Organization = {
  __typename?: 'Organization';
  councils: Array<Council>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  council: Council;
  councilCreationForm: CouncilCreationForm;
  councilCreationForms: Array<CouncilCreationForm>;
  councils: Array<Council>;
  organization: Organization;
  organizations: Array<Organization>;
  user?: Maybe<User>;
  users: Array<User>;
};


export type QueryCouncilArgs = {
  id: Scalars['ID']['input'];
};


export type QueryCouncilCreationFormArgs = {
  id: Scalars['ID']['input'];
};


export type QueryOrganizationArgs = {
  id: Scalars['ID']['input'];
};


export type QueryUserArgs = {
  id: Scalars['ID']['input'];
};

export enum ThresholdType {
  Absolute = 'ABSOLUTE',
  Relative = 'RELATIVE'
}

export type User = {
  __typename?: 'User';
  address: Scalars['String']['output'];
  adminOf: Array<CouncilCreationForm>;
  agreementAdminOf: Array<CouncilCreationForm>;
  complianceAdminOf: Array<CouncilCreationForm>;
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  memberOf: Array<CouncilCreationForm>;
  name?: Maybe<Scalars['String']['output']>;
};

export type UserInput = {
  address: Scalars['String']['input'];
  email: Scalars['String']['input'];
  id: Scalars['ID']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
};



export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = {}, TContext = {}, TArgs = {}> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = {}, TContext = {}, TArgs = {}> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = {}, TContext = {}> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = {}, TContext = {}> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = {}, TParent = {}, TContext = {}, TArgs = {}> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;



/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = {
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  Council: ResolverTypeWrapper<Council>;
  CouncilCreationForm: ResolverTypeWrapper<CouncilCreationForm>;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  MemberRequirements: ResolverTypeWrapper<MemberRequirements>;
  MemberRequirementsInput: MemberRequirementsInput;
  MemberSelectionType: MemberSelectionType;
  Mutation: ResolverTypeWrapper<{}>;
  Organization: ResolverTypeWrapper<Organization>;
  Query: ResolverTypeWrapper<{}>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  ThresholdType: ThresholdType;
  User: ResolverTypeWrapper<User>;
  UserInput: UserInput;
};

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = {
  Boolean: Scalars['Boolean']['output'];
  Council: Council;
  CouncilCreationForm: CouncilCreationForm;
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  MemberRequirements: MemberRequirements;
  MemberRequirementsInput: MemberRequirementsInput;
  Mutation: {};
  Organization: Organization;
  Query: {};
  String: Scalars['String']['output'];
  User: User;
  UserInput: UserInput;
};

export type CouncilResolvers<ContextType = any, ParentType extends ResolversParentTypes['Council'] = ResolversParentTypes['Council']> = {
  chain?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  creationForm?: Resolver<Maybe<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  deployed?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  hsg?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  membersCriteriaModule?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  membersSelectionModule?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization?: Resolver<ResolversTypes['Organization'], ParentType, ContextType>;
  treeId?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type CouncilCreationFormResolvers<ContextType = any, ParentType extends ResolversParentTypes['CouncilCreationForm'] = ResolversParentTypes['CouncilCreationForm']> = {
  admins?: Resolver<Array<ResolversTypes['User']>, ParentType, ContextType>;
  agreement?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  agreementAdmins?: Resolver<Array<ResolversTypes['User']>, ParentType, ContextType>;
  chain?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  collaborators?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  complianceAdmins?: Resolver<Array<ResolversTypes['User']>, ParentType, ContextType>;
  council?: Resolver<Maybe<ResolversTypes['Council']>, ParentType, ContextType>;
  councilDescription?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  councilName?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  creator?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  maxCouncilMembers?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  memberRequirements?: Resolver<Maybe<ResolversTypes['MemberRequirements']>, ParentType, ContextType>;
  members?: Resolver<Array<ResolversTypes['User']>, ParentType, ContextType>;
  membersSelectionType?: Resolver<Maybe<ResolversTypes['MemberSelectionType']>, ParentType, ContextType>;
  organizationName?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  thresholdMin?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  thresholdTarget?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  thresholdType?: Resolver<Maybe<ResolversTypes['ThresholdType']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type MemberRequirementsResolvers<ContextType = any, ParentType extends ResolversParentTypes['MemberRequirements'] = ResolversParentTypes['MemberRequirements']> = {
  holdTokens?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  passCompliance?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  signAgreement?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type MutationResolvers<ContextType = any, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = {
  createCouncil?: Resolver<ResolversTypes['Council'], ParentType, ContextType, RequireFields<MutationCreateCouncilArgs, 'deployed' | 'organizationId'>>;
  createCouncilCreationForm?: Resolver<ResolversTypes['CouncilCreationForm'], ParentType, ContextType, Partial<MutationCreateCouncilCreationFormArgs>>;
  createOrganization?: Resolver<ResolversTypes['Organization'], ParentType, ContextType, RequireFields<MutationCreateOrganizationArgs, 'name'>>;
  createUser?: Resolver<ResolversTypes['User'], ParentType, ContextType, RequireFields<MutationCreateUserArgs, 'address' | 'email'>>;
  updateCouncil?: Resolver<ResolversTypes['Council'], ParentType, ContextType, RequireFields<MutationUpdateCouncilArgs, 'deployed' | 'id'>>;
  updateCouncilCreationForm?: Resolver<ResolversTypes['CouncilCreationForm'], ParentType, ContextType, RequireFields<MutationUpdateCouncilCreationFormArgs, 'id'>>;
  updateOrganization?: Resolver<ResolversTypes['Organization'], ParentType, ContextType, RequireFields<MutationUpdateOrganizationArgs, 'id' | 'name'>>;
  updateUser?: Resolver<ResolversTypes['User'], ParentType, ContextType, RequireFields<MutationUpdateUserArgs, 'id'>>;
};

export type OrganizationResolvers<ContextType = any, ParentType extends ResolversParentTypes['Organization'] = ResolversParentTypes['Organization']> = {
  councils?: Resolver<Array<ResolversTypes['Council']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type QueryResolvers<ContextType = any, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = {
  council?: Resolver<ResolversTypes['Council'], ParentType, ContextType, RequireFields<QueryCouncilArgs, 'id'>>;
  councilCreationForm?: Resolver<ResolversTypes['CouncilCreationForm'], ParentType, ContextType, RequireFields<QueryCouncilCreationFormArgs, 'id'>>;
  councilCreationForms?: Resolver<Array<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  councils?: Resolver<Array<ResolversTypes['Council']>, ParentType, ContextType>;
  organization?: Resolver<ResolversTypes['Organization'], ParentType, ContextType, RequireFields<QueryOrganizationArgs, 'id'>>;
  organizations?: Resolver<Array<ResolversTypes['Organization']>, ParentType, ContextType>;
  user?: Resolver<Maybe<ResolversTypes['User']>, ParentType, ContextType, RequireFields<QueryUserArgs, 'id'>>;
  users?: Resolver<Array<ResolversTypes['User']>, ParentType, ContextType>;
};

export type UserResolvers<ContextType = any, ParentType extends ResolversParentTypes['User'] = ResolversParentTypes['User']> = {
  address?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  adminOf?: Resolver<Array<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  agreementAdminOf?: Resolver<Array<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  complianceAdminOf?: Resolver<Array<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  email?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  memberOf?: Resolver<Array<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  name?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Resolvers<ContextType = any> = {
  Council?: CouncilResolvers<ContextType>;
  CouncilCreationForm?: CouncilCreationFormResolvers<ContextType>;
  MemberRequirements?: MemberRequirementsResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  Organization?: OrganizationResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  User?: UserResolvers<ContextType>;
};

