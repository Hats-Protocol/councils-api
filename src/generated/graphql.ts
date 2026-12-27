import { GraphQLResolveInfo } from 'graphql';
import { Organization as PrismaOrganization, Council as PrismaCouncil, User as PrismaUser, CouncilCreationForm as PrismaCouncilCreationForm } from '@prisma/client';
import { Context } from '../authorization';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type GQLCouncil = {
  __typename?: 'Council';
  chain?: Maybe<Scalars['Int']['output']>;
  creationForm?: Maybe<GQLCouncilCreationForm>;
  deployed: Scalars['Boolean']['output'];
  hsg?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  membersCriteriaModule?: Maybe<Scalars['String']['output']>;
  membersSelectionModule?: Maybe<Scalars['String']['output']>;
  organization: GQLOrganization;
  treeId?: Maybe<Scalars['Int']['output']>;
};

export type GQLCouncilCreationForm = {
  __typename?: 'CouncilCreationForm';
  admins?: Maybe<Array<GQLUser>>;
  agreement?: Maybe<Scalars['String']['output']>;
  agreementAdmins?: Maybe<Array<GQLUser>>;
  chain?: Maybe<Scalars['Int']['output']>;
  collaborators: Array<Scalars['String']['output']>;
  completedOptionalSteps?: Maybe<Scalars['String']['output']>;
  complianceAdmins?: Maybe<Array<GQLUser>>;
  council?: Maybe<GQLCouncil>;
  councilDescription?: Maybe<Scalars['String']['output']>;
  councilId?: Maybe<Scalars['ID']['output']>;
  councilName?: Maybe<Scalars['String']['output']>;
  createAgreementAdminRole?: Maybe<Scalars['Boolean']['output']>;
  createComplianceAdminRole?: Maybe<Scalars['Boolean']['output']>;
  createdAt?: Maybe<Scalars['String']['output']>;
  creator?: Maybe<Scalars['String']['output']>;
  eligibilityRequirements?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  maxCouncilMembers?: Maybe<Scalars['Int']['output']>;
  memberRequirements?: Maybe<GQLMemberRequirements>;
  members?: Maybe<Array<GQLUser>>;
  membersSelectionType?: Maybe<GQLMemberSelectionType>;
  organizationName?: Maybe<Scalars['String']['output']>;
  payer?: Maybe<GQLUser>;
  thresholdMin?: Maybe<Scalars['Int']['output']>;
  thresholdTarget?: Maybe<Scalars['Int']['output']>;
  thresholdType?: Maybe<GQLThresholdType>;
  tokenAddress?: Maybe<Scalars['String']['output']>;
  tokenAmount?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['String']['output']>;
};

export type GQLCouncilWhereInput = {
  chain?: InputMaybe<Scalars['Int']['input']>;
  hsg?: InputMaybe<Scalars['String']['input']>;
  safe?: InputMaybe<Scalars['String']['input']>;
};

export type GQLMemberRequirements = {
  __typename?: 'MemberRequirements';
  holdTokens: Scalars['Boolean']['output'];
  passCompliance: Scalars['Boolean']['output'];
  signAgreement: Scalars['Boolean']['output'];
};

export type GQLMemberRequirementsInput = {
  holdTokens: Scalars['Boolean']['input'];
  passCompliance: Scalars['Boolean']['input'];
  signAgreement: Scalars['Boolean']['input'];
};

export enum GQLMemberSelectionType {
  Allowlist = 'ALLOWLIST',
  Election = 'ELECTION'
}

export type GQLMutation = {
  __typename?: 'Mutation';
  createCouncil: GQLCouncil;
  createCouncilCreationForm: GQLCouncilCreationForm;
  createNotification: GQLNotification;
  createNotifications: Array<GQLNotification>;
  createOrganization: GQLOrganization;
  createUser: GQLUser;
  updateCouncil: GQLCouncil;
  updateCouncilCreationForm: GQLCouncilCreationForm;
  updateNotification: GQLNotification;
  updateOrganization: GQLOrganization;
  updateUser: GQLUser;
};


export type GQLMutationCreateCouncilArgs = {
  chain?: InputMaybe<Scalars['Int']['input']>;
  deployed: Scalars['Boolean']['input'];
  hsg?: InputMaybe<Scalars['String']['input']>;
  membersCriteriaModule?: InputMaybe<Scalars['String']['input']>;
  membersSelectionModule?: InputMaybe<Scalars['String']['input']>;
  organizationId: Scalars['ID']['input'];
  treeId?: InputMaybe<Scalars['Int']['input']>;
};


export type GQLMutationCreateCouncilCreationFormArgs = {
  admins?: InputMaybe<Array<GQLUserInput>>;
  agreement?: InputMaybe<Scalars['String']['input']>;
  agreementAdmins?: InputMaybe<Array<GQLUserInput>>;
  chain?: InputMaybe<Scalars['Int']['input']>;
  collaborators?: InputMaybe<Array<Scalars['String']['input']>>;
  completedOptionalSteps?: InputMaybe<Scalars['String']['input']>;
  complianceAdmins?: InputMaybe<Array<GQLUserInput>>;
  councilDescription?: InputMaybe<Scalars['String']['input']>;
  councilId?: InputMaybe<Scalars['ID']['input']>;
  councilName?: InputMaybe<Scalars['String']['input']>;
  createAgreementAdminRole?: InputMaybe<Scalars['Boolean']['input']>;
  createComplianceAdminRole?: InputMaybe<Scalars['Boolean']['input']>;
  creator?: InputMaybe<Scalars['String']['input']>;
  eligibilityRequirements?: InputMaybe<Scalars['String']['input']>;
  maxCouncilMembers?: InputMaybe<Scalars['Int']['input']>;
  memberRequirements?: InputMaybe<GQLMemberRequirementsInput>;
  members?: InputMaybe<Array<GQLUserInput>>;
  membersSelectionType?: InputMaybe<GQLMemberSelectionType>;
  organizationName?: InputMaybe<Scalars['String']['input']>;
  payer?: InputMaybe<GQLUserInput>;
  thresholdMin?: InputMaybe<Scalars['Int']['input']>;
  thresholdTarget?: InputMaybe<Scalars['Int']['input']>;
  thresholdType?: InputMaybe<GQLThresholdType>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenAmount?: InputMaybe<Scalars['String']['input']>;
};


export type GQLMutationCreateNotificationArgs = {
  councilId: Scalars['ID']['input'];
  email: Scalars['String']['input'];
  notificationId: Scalars['String']['input'];
  userId: Scalars['String']['input'];
  variables?: InputMaybe<Scalars['String']['input']>;
};


export type GQLMutationCreateNotificationsArgs = {
  notifications: Array<GQLNotificationInput>;
};


export type GQLMutationCreateOrganizationArgs = {
  name: Scalars['String']['input'];
};


export type GQLMutationCreateUserArgs = {
  address: Scalars['String']['input'];
  email: Scalars['String']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  telegram?: InputMaybe<Scalars['String']['input']>;
};


export type GQLMutationUpdateCouncilArgs = {
  chain?: InputMaybe<Scalars['Int']['input']>;
  deployed: Scalars['Boolean']['input'];
  hsg?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  membersCriteriaModule?: InputMaybe<Scalars['String']['input']>;
  membersSelectionModule?: InputMaybe<Scalars['String']['input']>;
  organizationId?: InputMaybe<Scalars['ID']['input']>;
  treeId?: InputMaybe<Scalars['Int']['input']>;
};


export type GQLMutationUpdateCouncilCreationFormArgs = {
  admins?: InputMaybe<Array<GQLUserInput>>;
  agreement?: InputMaybe<Scalars['String']['input']>;
  agreementAdmins?: InputMaybe<Array<GQLUserInput>>;
  chain?: InputMaybe<Scalars['Int']['input']>;
  collaborators?: InputMaybe<Array<Scalars['String']['input']>>;
  completedOptionalSteps?: InputMaybe<Scalars['String']['input']>;
  complianceAdmins?: InputMaybe<Array<GQLUserInput>>;
  councilDescription?: InputMaybe<Scalars['String']['input']>;
  councilId?: InputMaybe<Scalars['ID']['input']>;
  councilName?: InputMaybe<Scalars['String']['input']>;
  createAgreementAdminRole?: InputMaybe<Scalars['Boolean']['input']>;
  createComplianceAdminRole?: InputMaybe<Scalars['Boolean']['input']>;
  creator?: InputMaybe<Scalars['String']['input']>;
  eligibilityRequirements?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  maxCouncilMembers?: InputMaybe<Scalars['Int']['input']>;
  memberRequirements?: InputMaybe<GQLMemberRequirementsInput>;
  members?: InputMaybe<Array<GQLUserInput>>;
  membersSelectionType?: InputMaybe<GQLMemberSelectionType>;
  organizationName?: InputMaybe<Scalars['String']['input']>;
  payer?: InputMaybe<GQLUserInput>;
  thresholdMin?: InputMaybe<Scalars['Int']['input']>;
  thresholdTarget?: InputMaybe<Scalars['Int']['input']>;
  thresholdType?: InputMaybe<GQLThresholdType>;
  tokenAddress?: InputMaybe<Scalars['String']['input']>;
  tokenAmount?: InputMaybe<Scalars['String']['input']>;
};


export type GQLMutationUpdateNotificationArgs = {
  id: Scalars['ID']['input'];
  notSentReason?: InputMaybe<Scalars['String']['input']>;
  sent: Scalars['Boolean']['input'];
  sentAt?: InputMaybe<Scalars['String']['input']>;
};


export type GQLMutationUpdateOrganizationArgs = {
  id: Scalars['ID']['input'];
  name: Scalars['String']['input'];
};


export type GQLMutationUpdateUserArgs = {
  address?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  telegram?: InputMaybe<Scalars['String']['input']>;
};

export type GQLNotification = {
  __typename?: 'Notification';
  councilId: Scalars['ID']['output'];
  createdAt?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  notSentReason?: Maybe<Scalars['String']['output']>;
  notificationId: Scalars['String']['output'];
  sent: Scalars['Boolean']['output'];
  sentAt?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['String']['output']>;
  user: GQLUser;
  userId: Scalars['String']['output'];
  variables?: Maybe<Scalars['String']['output']>;
};

export type GQLNotificationInput = {
  councilId: Scalars['ID']['input'];
  email: Scalars['String']['input'];
  notSentReason?: InputMaybe<Scalars['String']['input']>;
  notificationId: Scalars['String']['input'];
  sent: Scalars['Boolean']['input'];
  sentAt?: InputMaybe<Scalars['String']['input']>;
  userId: Scalars['String']['input'];
  variables?: InputMaybe<Scalars['String']['input']>;
};

export type GQLOrganization = {
  __typename?: 'Organization';
  councils: Array<GQLCouncil>;
  createdAt?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['String']['output']>;
};

export type GQLOrganizationWhereInput = {
  name?: InputMaybe<Scalars['String']['input']>;
  userAddress?: InputMaybe<Scalars['String']['input']>;
};

export type GQLQuery = {
  __typename?: 'Query';
  council: GQLCouncil;
  councilCreationForm: GQLCouncilCreationForm;
  councilCreationForms: Array<GQLCouncilCreationForm>;
  councils: Array<GQLCouncil>;
  notification?: Maybe<GQLNotification>;
  notifications: Array<GQLNotification>;
  organization: GQLOrganization;
  organizations: Array<GQLOrganization>;
  user?: Maybe<GQLUser>;
  users: Array<GQLUser>;
};


export type GQLQueryCouncilArgs = {
  id: Scalars['ID']['input'];
};


export type GQLQueryCouncilCreationFormArgs = {
  id: Scalars['ID']['input'];
};


export type GQLQueryCouncilsArgs = {
  where?: InputMaybe<GQLCouncilWhereInput>;
};


export type GQLQueryNotificationArgs = {
  id: Scalars['ID']['input'];
};


export type GQLQueryOrganizationArgs = {
  id: Scalars['ID']['input'];
};


export type GQLQueryOrganizationsArgs = {
  where?: InputMaybe<GQLOrganizationWhereInput>;
};


export type GQLQueryUserArgs = {
  id: Scalars['ID']['input'];
};

export enum GQLThresholdType {
  Absolute = 'ABSOLUTE',
  Relative = 'RELATIVE'
}

export type GQLUser = {
  __typename?: 'User';
  address: Scalars['String']['output'];
  adminOf: Array<GQLCouncilCreationForm>;
  agreementAdminOf: Array<GQLCouncilCreationForm>;
  complianceAdminOf: Array<GQLCouncilCreationForm>;
  createdAt?: Maybe<Scalars['String']['output']>;
  /** Null unless the caller may see this user's contact details. */
  email?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  memberOf: Array<GQLCouncilCreationForm>;
  name?: Maybe<Scalars['String']['output']>;
  notifications?: Maybe<Array<GQLNotification>>;
  payerOf: Array<GQLCouncilCreationForm>;
  /** Null unless the caller may see this user's contact details. */
  telegram?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['String']['output']>;
};

export type GQLUserInput = {
  address: Scalars['String']['input'];
  email: Scalars['String']['input'];
  id: Scalars['ID']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  telegram?: InputMaybe<Scalars['String']['input']>;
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
export type GQLResolversTypes = {
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  Council: ResolverTypeWrapper<PrismaCouncil>;
  CouncilCreationForm: ResolverTypeWrapper<PrismaCouncilCreationForm>;
  CouncilWhereInput: GQLCouncilWhereInput;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  MemberRequirements: ResolverTypeWrapper<GQLMemberRequirements>;
  MemberRequirementsInput: GQLMemberRequirementsInput;
  MemberSelectionType: GQLMemberSelectionType;
  Mutation: ResolverTypeWrapper<{}>;
  Notification: ResolverTypeWrapper<Omit<GQLNotification, 'user'> & { user: GQLResolversTypes['User'] }>;
  NotificationInput: GQLNotificationInput;
  Organization: ResolverTypeWrapper<PrismaOrganization>;
  OrganizationWhereInput: GQLOrganizationWhereInput;
  Query: ResolverTypeWrapper<{}>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  ThresholdType: GQLThresholdType;
  User: ResolverTypeWrapper<PrismaUser>;
  UserInput: GQLUserInput;
};

/** Mapping between all available schema types and the resolvers parents */
export type GQLResolversParentTypes = {
  Boolean: Scalars['Boolean']['output'];
  Council: PrismaCouncil;
  CouncilCreationForm: PrismaCouncilCreationForm;
  CouncilWhereInput: GQLCouncilWhereInput;
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  MemberRequirements: GQLMemberRequirements;
  MemberRequirementsInput: GQLMemberRequirementsInput;
  Mutation: {};
  Notification: Omit<GQLNotification, 'user'> & { user: GQLResolversParentTypes['User'] };
  NotificationInput: GQLNotificationInput;
  Organization: PrismaOrganization;
  OrganizationWhereInput: GQLOrganizationWhereInput;
  Query: {};
  String: Scalars['String']['output'];
  User: PrismaUser;
  UserInput: GQLUserInput;
};

export type GQLCouncilResolvers<ContextType = Context, ParentType extends GQLResolversParentTypes['Council'] = GQLResolversParentTypes['Council']> = {
  chain?: Resolver<Maybe<GQLResolversTypes['Int']>, ParentType, ContextType>;
  creationForm?: Resolver<Maybe<GQLResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  deployed?: Resolver<GQLResolversTypes['Boolean'], ParentType, ContextType>;
  hsg?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<GQLResolversTypes['ID'], ParentType, ContextType>;
  membersCriteriaModule?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  membersSelectionModule?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  organization?: Resolver<GQLResolversTypes['Organization'], ParentType, ContextType>;
  treeId?: Resolver<Maybe<GQLResolversTypes['Int']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GQLCouncilCreationFormResolvers<ContextType = Context, ParentType extends GQLResolversParentTypes['CouncilCreationForm'] = GQLResolversParentTypes['CouncilCreationForm']> = {
  admins?: Resolver<Maybe<Array<GQLResolversTypes['User']>>, ParentType, ContextType>;
  agreement?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  agreementAdmins?: Resolver<Maybe<Array<GQLResolversTypes['User']>>, ParentType, ContextType>;
  chain?: Resolver<Maybe<GQLResolversTypes['Int']>, ParentType, ContextType>;
  collaborators?: Resolver<Array<GQLResolversTypes['String']>, ParentType, ContextType>;
  completedOptionalSteps?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  complianceAdmins?: Resolver<Maybe<Array<GQLResolversTypes['User']>>, ParentType, ContextType>;
  council?: Resolver<Maybe<GQLResolversTypes['Council']>, ParentType, ContextType>;
  councilDescription?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  councilId?: Resolver<Maybe<GQLResolversTypes['ID']>, ParentType, ContextType>;
  councilName?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  createAgreementAdminRole?: Resolver<Maybe<GQLResolversTypes['Boolean']>, ParentType, ContextType>;
  createComplianceAdminRole?: Resolver<Maybe<GQLResolversTypes['Boolean']>, ParentType, ContextType>;
  createdAt?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  creator?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  eligibilityRequirements?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<GQLResolversTypes['ID'], ParentType, ContextType>;
  maxCouncilMembers?: Resolver<Maybe<GQLResolversTypes['Int']>, ParentType, ContextType>;
  memberRequirements?: Resolver<Maybe<GQLResolversTypes['MemberRequirements']>, ParentType, ContextType>;
  members?: Resolver<Maybe<Array<GQLResolversTypes['User']>>, ParentType, ContextType>;
  membersSelectionType?: Resolver<Maybe<GQLResolversTypes['MemberSelectionType']>, ParentType, ContextType>;
  organizationName?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  payer?: Resolver<Maybe<GQLResolversTypes['User']>, ParentType, ContextType>;
  thresholdMin?: Resolver<Maybe<GQLResolversTypes['Int']>, ParentType, ContextType>;
  thresholdTarget?: Resolver<Maybe<GQLResolversTypes['Int']>, ParentType, ContextType>;
  thresholdType?: Resolver<Maybe<GQLResolversTypes['ThresholdType']>, ParentType, ContextType>;
  tokenAddress?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  tokenAmount?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  updatedAt?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GQLMemberRequirementsResolvers<ContextType = Context, ParentType extends GQLResolversParentTypes['MemberRequirements'] = GQLResolversParentTypes['MemberRequirements']> = {
  holdTokens?: Resolver<GQLResolversTypes['Boolean'], ParentType, ContextType>;
  passCompliance?: Resolver<GQLResolversTypes['Boolean'], ParentType, ContextType>;
  signAgreement?: Resolver<GQLResolversTypes['Boolean'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GQLMutationResolvers<ContextType = Context, ParentType extends GQLResolversParentTypes['Mutation'] = GQLResolversParentTypes['Mutation']> = {
  createCouncil?: Resolver<GQLResolversTypes['Council'], ParentType, ContextType, RequireFields<GQLMutationCreateCouncilArgs, 'deployed' | 'organizationId'>>;
  createCouncilCreationForm?: Resolver<GQLResolversTypes['CouncilCreationForm'], ParentType, ContextType, Partial<GQLMutationCreateCouncilCreationFormArgs>>;
  createNotification?: Resolver<GQLResolversTypes['Notification'], ParentType, ContextType, RequireFields<GQLMutationCreateNotificationArgs, 'councilId' | 'email' | 'notificationId' | 'userId'>>;
  createNotifications?: Resolver<Array<GQLResolversTypes['Notification']>, ParentType, ContextType, RequireFields<GQLMutationCreateNotificationsArgs, 'notifications'>>;
  createOrganization?: Resolver<GQLResolversTypes['Organization'], ParentType, ContextType, RequireFields<GQLMutationCreateOrganizationArgs, 'name'>>;
  createUser?: Resolver<GQLResolversTypes['User'], ParentType, ContextType, RequireFields<GQLMutationCreateUserArgs, 'address' | 'email'>>;
  updateCouncil?: Resolver<GQLResolversTypes['Council'], ParentType, ContextType, RequireFields<GQLMutationUpdateCouncilArgs, 'deployed' | 'id'>>;
  updateCouncilCreationForm?: Resolver<GQLResolversTypes['CouncilCreationForm'], ParentType, ContextType, RequireFields<GQLMutationUpdateCouncilCreationFormArgs, 'id'>>;
  updateNotification?: Resolver<GQLResolversTypes['Notification'], ParentType, ContextType, RequireFields<GQLMutationUpdateNotificationArgs, 'id' | 'sent'>>;
  updateOrganization?: Resolver<GQLResolversTypes['Organization'], ParentType, ContextType, RequireFields<GQLMutationUpdateOrganizationArgs, 'id' | 'name'>>;
  updateUser?: Resolver<GQLResolversTypes['User'], ParentType, ContextType, RequireFields<GQLMutationUpdateUserArgs, 'id'>>;
};

export type GQLNotificationResolvers<ContextType = Context, ParentType extends GQLResolversParentTypes['Notification'] = GQLResolversParentTypes['Notification']> = {
  councilId?: Resolver<GQLResolversTypes['ID'], ParentType, ContextType>;
  createdAt?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  email?: Resolver<GQLResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<GQLResolversTypes['ID'], ParentType, ContextType>;
  notSentReason?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  notificationId?: Resolver<GQLResolversTypes['String'], ParentType, ContextType>;
  sent?: Resolver<GQLResolversTypes['Boolean'], ParentType, ContextType>;
  sentAt?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  updatedAt?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  user?: Resolver<GQLResolversTypes['User'], ParentType, ContextType>;
  userId?: Resolver<GQLResolversTypes['String'], ParentType, ContextType>;
  variables?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GQLOrganizationResolvers<ContextType = Context, ParentType extends GQLResolversParentTypes['Organization'] = GQLResolversParentTypes['Organization']> = {
  councils?: Resolver<Array<GQLResolversTypes['Council']>, ParentType, ContextType>;
  createdAt?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<GQLResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<GQLResolversTypes['String'], ParentType, ContextType>;
  updatedAt?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GQLQueryResolvers<ContextType = Context, ParentType extends GQLResolversParentTypes['Query'] = GQLResolversParentTypes['Query']> = {
  council?: Resolver<GQLResolversTypes['Council'], ParentType, ContextType, RequireFields<GQLQueryCouncilArgs, 'id'>>;
  councilCreationForm?: Resolver<GQLResolversTypes['CouncilCreationForm'], ParentType, ContextType, RequireFields<GQLQueryCouncilCreationFormArgs, 'id'>>;
  councilCreationForms?: Resolver<Array<GQLResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  councils?: Resolver<Array<GQLResolversTypes['Council']>, ParentType, ContextType, Partial<GQLQueryCouncilsArgs>>;
  notification?: Resolver<Maybe<GQLResolversTypes['Notification']>, ParentType, ContextType, RequireFields<GQLQueryNotificationArgs, 'id'>>;
  notifications?: Resolver<Array<GQLResolversTypes['Notification']>, ParentType, ContextType>;
  organization?: Resolver<GQLResolversTypes['Organization'], ParentType, ContextType, RequireFields<GQLQueryOrganizationArgs, 'id'>>;
  organizations?: Resolver<Array<GQLResolversTypes['Organization']>, ParentType, ContextType, Partial<GQLQueryOrganizationsArgs>>;
  user?: Resolver<Maybe<GQLResolversTypes['User']>, ParentType, ContextType, RequireFields<GQLQueryUserArgs, 'id'>>;
  users?: Resolver<Array<GQLResolversTypes['User']>, ParentType, ContextType>;
};

export type GQLUserResolvers<ContextType = Context, ParentType extends GQLResolversParentTypes['User'] = GQLResolversParentTypes['User']> = {
  address?: Resolver<GQLResolversTypes['String'], ParentType, ContextType>;
  adminOf?: Resolver<Array<GQLResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  agreementAdminOf?: Resolver<Array<GQLResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  complianceAdminOf?: Resolver<Array<GQLResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  createdAt?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  email?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<GQLResolversTypes['ID'], ParentType, ContextType>;
  memberOf?: Resolver<Array<GQLResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  name?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  notifications?: Resolver<Maybe<Array<GQLResolversTypes['Notification']>>, ParentType, ContextType>;
  payerOf?: Resolver<Array<GQLResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  telegram?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  updatedAt?: Resolver<Maybe<GQLResolversTypes['String']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type GQLResolvers<ContextType = Context> = {
  Council?: GQLCouncilResolvers<ContextType>;
  CouncilCreationForm?: GQLCouncilCreationFormResolvers<ContextType>;
  MemberRequirements?: GQLMemberRequirementsResolvers<ContextType>;
  Mutation?: GQLMutationResolvers<ContextType>;
  Notification?: GQLNotificationResolvers<ContextType>;
  Organization?: GQLOrganizationResolvers<ContextType>;
  Query?: GQLQueryResolvers<ContextType>;
  User?: GQLUserResolvers<ContextType>;
};

