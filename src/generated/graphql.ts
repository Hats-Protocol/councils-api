import { GraphQLResolveInfo } from 'graphql';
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

export type AgreementCriteria = {
  __typename?: 'AgreementCriteria';
  agreement?: Maybe<Scalars['String']['output']>;
  form?: Maybe<CouncilCreationForm>;
  id: Scalars['ID']['output'];
};

export type AgreementInput = {
  agreement: Scalars['String']['input'];
};

export type AllowlistInitialData = {
  __typename?: 'AllowlistInitialData';
  admins: Array<Scalars['String']['output']>;
  form?: Maybe<CouncilCreationForm>;
  id: Scalars['ID']['output'];
  members: Array<Scalars['String']['output']>;
};

export type AllowlistInput = {
  admins: Array<Scalars['String']['input']>;
  members: Array<Scalars['String']['input']>;
};

export type Council = {
  __typename?: 'Council';
  chain?: Maybe<Scalars['Int']['output']>;
  creationForm?: Maybe<CouncilCreationForm>;
  deployed?: Maybe<Scalars['Boolean']['output']>;
  hsg?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  membersCriteriaModule?: Maybe<Scalars['String']['output']>;
  membersSelectionModule?: Maybe<Scalars['String']['output']>;
  organization?: Maybe<Organization>;
  treeId?: Maybe<Scalars['Int']['output']>;
};

export type CouncilCreationForm = {
  __typename?: 'CouncilCreationForm';
  agreementCriteria?: Maybe<AgreementCriteria>;
  chain?: Maybe<Scalars['Int']['output']>;
  collaborators: Array<Scalars['String']['output']>;
  council?: Maybe<Council>;
  councilDescription?: Maybe<Scalars['String']['output']>;
  councilName?: Maybe<Scalars['String']['output']>;
  creator?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  kycCriteria?: Maybe<KycCriteria>;
  maxCouncilMembers?: Maybe<Scalars['Int']['output']>;
  membersAllowlist?: Maybe<AllowlistInitialData>;
  membersElection?: Maybe<ElectionInitialData>;
  membersSelectionType?: Maybe<MemberSelectionType>;
  organizationName?: Maybe<Scalars['String']['output']>;
  thresholdMin?: Maybe<Scalars['Int']['output']>;
  thresholdTarget?: Maybe<Scalars['Int']['output']>;
  thresholdType?: Maybe<ThresholdType>;
  tokenCriteria?: Maybe<TokenCriteria>;
};

export type ElectionInitialData = {
  __typename?: 'ElectionInitialData';
  form?: Maybe<CouncilCreationForm>;
  id: Scalars['ID']['output'];
};

export type ElectionInput = {
  placeholder?: InputMaybe<Scalars['Boolean']['input']>;
};

export type KycCriteria = {
  __typename?: 'KycCriteria';
  form?: Maybe<CouncilCreationForm>;
  id: Scalars['ID']['output'];
  verifiers: Array<Scalars['String']['output']>;
};

export type KycInput = {
  verifiers: Array<Scalars['String']['input']>;
};

export enum MemberSelectionType {
  Allowlist = 'ALLOWLIST',
  Election = 'ELECTION'
}

export type Mutation = {
  __typename?: 'Mutation';
  createAgreementCriteria?: Maybe<AgreementCriteria>;
  createAllowlistInitialData?: Maybe<AllowlistInitialData>;
  createCouncil?: Maybe<Council>;
  createCouncilCreationForm?: Maybe<CouncilCreationForm>;
  createElectionInitialData?: Maybe<ElectionInitialData>;
  createKycCriteria?: Maybe<KycCriteria>;
  createOrganization?: Maybe<Organization>;
  createTokenCriteria?: Maybe<TokenCriteria>;
  updateAgreementCriteria?: Maybe<AgreementCriteria>;
  updateAllowlistInitialData?: Maybe<AllowlistInitialData>;
  updateCouncil?: Maybe<Council>;
  updateCouncilCreationForm?: Maybe<CouncilCreationForm>;
  updateElectionInitialData?: Maybe<ElectionInitialData>;
  updateKycCriteria?: Maybe<KycCriteria>;
  updateOrganization?: Maybe<Organization>;
  updateTokenCriteria?: Maybe<TokenCriteria>;
};


export type MutationCreateAgreementCriteriaArgs = {
  agreement?: InputMaybe<Scalars['String']['input']>;
  formId: Scalars['ID']['input'];
};


export type MutationCreateAllowlistInitialDataArgs = {
  admins?: InputMaybe<Array<Scalars['String']['input']>>;
  formId: Scalars['ID']['input'];
  members?: InputMaybe<Array<Scalars['String']['input']>>;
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
  agreementCriteria?: InputMaybe<AgreementInput>;
  chain?: InputMaybe<Scalars['Int']['input']>;
  collaborators?: InputMaybe<Array<Scalars['String']['input']>>;
  councilDescription?: InputMaybe<Scalars['String']['input']>;
  councilId?: InputMaybe<Scalars['ID']['input']>;
  councilName?: InputMaybe<Scalars['String']['input']>;
  creator?: InputMaybe<Scalars['String']['input']>;
  kycCriteria?: InputMaybe<KycInput>;
  maxCouncilMembers?: InputMaybe<Scalars['Int']['input']>;
  membersAllowlist?: InputMaybe<AllowlistInput>;
  membersElection?: InputMaybe<ElectionInput>;
  membersSelectionType?: InputMaybe<MemberSelectionType>;
  organizationName?: InputMaybe<Scalars['String']['input']>;
  thresholdMin?: InputMaybe<Scalars['Int']['input']>;
  thresholdTarget?: InputMaybe<Scalars['Int']['input']>;
  thresholdType?: InputMaybe<ThresholdType>;
  tokenCriteria?: InputMaybe<TokenInput>;
};


export type MutationCreateElectionInitialDataArgs = {
  formId: Scalars['ID']['input'];
};


export type MutationCreateKycCriteriaArgs = {
  formId: Scalars['ID']['input'];
  verifiers?: InputMaybe<Array<Scalars['String']['input']>>;
};


export type MutationCreateOrganizationArgs = {
  name: Scalars['String']['input'];
};


export type MutationCreateTokenCriteriaArgs = {
  formId: Scalars['ID']['input'];
};


export type MutationUpdateAgreementCriteriaArgs = {
  agreement?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
};


export type MutationUpdateAllowlistInitialDataArgs = {
  admins?: InputMaybe<Array<Scalars['String']['input']>>;
  id: Scalars['ID']['input'];
  members?: InputMaybe<Array<Scalars['String']['input']>>;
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
  agreementCriteria?: InputMaybe<AgreementInput>;
  chain?: InputMaybe<Scalars['Int']['input']>;
  collaborators?: InputMaybe<Array<Scalars['String']['input']>>;
  councilDescription?: InputMaybe<Scalars['String']['input']>;
  councilName?: InputMaybe<Scalars['String']['input']>;
  creator?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['ID']['input'];
  kycCriteria?: InputMaybe<KycInput>;
  maxCouncilMembers?: InputMaybe<Scalars['Int']['input']>;
  membersAllowlist?: InputMaybe<AllowlistInput>;
  membersElection?: InputMaybe<ElectionInput>;
  membersSelectionType?: InputMaybe<MemberSelectionType>;
  organizationName?: InputMaybe<Scalars['String']['input']>;
  thresholdMin?: InputMaybe<Scalars['Int']['input']>;
  thresholdTarget?: InputMaybe<Scalars['Int']['input']>;
  thresholdType?: InputMaybe<ThresholdType>;
  tokenCriteria?: InputMaybe<TokenInput>;
};


export type MutationUpdateElectionInitialDataArgs = {
  id: Scalars['ID']['input'];
};


export type MutationUpdateKycCriteriaArgs = {
  id: Scalars['ID']['input'];
  verifiers?: InputMaybe<Array<Scalars['String']['input']>>;
};


export type MutationUpdateOrganizationArgs = {
  id: Scalars['ID']['input'];
  name: Scalars['String']['input'];
};


export type MutationUpdateTokenCriteriaArgs = {
  id: Scalars['ID']['input'];
};

export type Organization = {
  __typename?: 'Organization';
  councils: Array<Maybe<Council>>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type Query = {
  __typename?: 'Query';
  council?: Maybe<Council>;
  councilCreationForm?: Maybe<CouncilCreationForm>;
  councilCreationForms?: Maybe<Array<Maybe<CouncilCreationForm>>>;
  councils?: Maybe<Array<Maybe<Council>>>;
  organization?: Maybe<Organization>;
  organizations?: Maybe<Array<Maybe<Organization>>>;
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

export enum ThresholdType {
  Absolute = 'ABSOLUTE',
  Relative = 'RELATIVE'
}

export type TokenCriteria = {
  __typename?: 'TokenCriteria';
  form?: Maybe<CouncilCreationForm>;
  id: Scalars['ID']['output'];
};

export type TokenInput = {
  placeholder?: InputMaybe<Scalars['Boolean']['input']>;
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
  AgreementCriteria: ResolverTypeWrapper<AgreementCriteria>;
  AgreementInput: AgreementInput;
  AllowlistInitialData: ResolverTypeWrapper<AllowlistInitialData>;
  AllowlistInput: AllowlistInput;
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  Council: ResolverTypeWrapper<Council>;
  CouncilCreationForm: ResolverTypeWrapper<CouncilCreationForm>;
  ElectionInitialData: ResolverTypeWrapper<ElectionInitialData>;
  ElectionInput: ElectionInput;
  ID: ResolverTypeWrapper<Scalars['ID']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  KycCriteria: ResolverTypeWrapper<KycCriteria>;
  KycInput: KycInput;
  MemberSelectionType: MemberSelectionType;
  Mutation: ResolverTypeWrapper<{}>;
  Organization: ResolverTypeWrapper<Organization>;
  Query: ResolverTypeWrapper<{}>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  ThresholdType: ThresholdType;
  TokenCriteria: ResolverTypeWrapper<TokenCriteria>;
  TokenInput: TokenInput;
};

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = {
  AgreementCriteria: AgreementCriteria;
  AgreementInput: AgreementInput;
  AllowlistInitialData: AllowlistInitialData;
  AllowlistInput: AllowlistInput;
  Boolean: Scalars['Boolean']['output'];
  Council: Council;
  CouncilCreationForm: CouncilCreationForm;
  ElectionInitialData: ElectionInitialData;
  ElectionInput: ElectionInput;
  ID: Scalars['ID']['output'];
  Int: Scalars['Int']['output'];
  KycCriteria: KycCriteria;
  KycInput: KycInput;
  Mutation: {};
  Organization: Organization;
  Query: {};
  String: Scalars['String']['output'];
  TokenCriteria: TokenCriteria;
  TokenInput: TokenInput;
};

export type AgreementCriteriaResolvers<ContextType = any, ParentType extends ResolversParentTypes['AgreementCriteria'] = ResolversParentTypes['AgreementCriteria']> = {
  agreement?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  form?: Resolver<Maybe<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type AllowlistInitialDataResolvers<ContextType = any, ParentType extends ResolversParentTypes['AllowlistInitialData'] = ResolversParentTypes['AllowlistInitialData']> = {
  admins?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  form?: Resolver<Maybe<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  members?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type CouncilResolvers<ContextType = any, ParentType extends ResolversParentTypes['Council'] = ResolversParentTypes['Council']> = {
  chain?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  creationForm?: Resolver<Maybe<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  deployed?: Resolver<Maybe<ResolversTypes['Boolean']>, ParentType, ContextType>;
  hsg?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  membersCriteriaModule?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  membersSelectionModule?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  organization?: Resolver<Maybe<ResolversTypes['Organization']>, ParentType, ContextType>;
  treeId?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type CouncilCreationFormResolvers<ContextType = any, ParentType extends ResolversParentTypes['CouncilCreationForm'] = ResolversParentTypes['CouncilCreationForm']> = {
  agreementCriteria?: Resolver<Maybe<ResolversTypes['AgreementCriteria']>, ParentType, ContextType>;
  chain?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  collaborators?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  council?: Resolver<Maybe<ResolversTypes['Council']>, ParentType, ContextType>;
  councilDescription?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  councilName?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  creator?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  kycCriteria?: Resolver<Maybe<ResolversTypes['KycCriteria']>, ParentType, ContextType>;
  maxCouncilMembers?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  membersAllowlist?: Resolver<Maybe<ResolversTypes['AllowlistInitialData']>, ParentType, ContextType>;
  membersElection?: Resolver<Maybe<ResolversTypes['ElectionInitialData']>, ParentType, ContextType>;
  membersSelectionType?: Resolver<Maybe<ResolversTypes['MemberSelectionType']>, ParentType, ContextType>;
  organizationName?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  thresholdMin?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  thresholdTarget?: Resolver<Maybe<ResolversTypes['Int']>, ParentType, ContextType>;
  thresholdType?: Resolver<Maybe<ResolversTypes['ThresholdType']>, ParentType, ContextType>;
  tokenCriteria?: Resolver<Maybe<ResolversTypes['TokenCriteria']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type ElectionInitialDataResolvers<ContextType = any, ParentType extends ResolversParentTypes['ElectionInitialData'] = ResolversParentTypes['ElectionInitialData']> = {
  form?: Resolver<Maybe<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type KycCriteriaResolvers<ContextType = any, ParentType extends ResolversParentTypes['KycCriteria'] = ResolversParentTypes['KycCriteria']> = {
  form?: Resolver<Maybe<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  verifiers?: Resolver<Array<ResolversTypes['String']>, ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type MutationResolvers<ContextType = any, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = {
  createAgreementCriteria?: Resolver<Maybe<ResolversTypes['AgreementCriteria']>, ParentType, ContextType, RequireFields<MutationCreateAgreementCriteriaArgs, 'formId'>>;
  createAllowlistInitialData?: Resolver<Maybe<ResolversTypes['AllowlistInitialData']>, ParentType, ContextType, RequireFields<MutationCreateAllowlistInitialDataArgs, 'formId'>>;
  createCouncil?: Resolver<Maybe<ResolversTypes['Council']>, ParentType, ContextType, RequireFields<MutationCreateCouncilArgs, 'deployed' | 'organizationId'>>;
  createCouncilCreationForm?: Resolver<Maybe<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType, Partial<MutationCreateCouncilCreationFormArgs>>;
  createElectionInitialData?: Resolver<Maybe<ResolversTypes['ElectionInitialData']>, ParentType, ContextType, RequireFields<MutationCreateElectionInitialDataArgs, 'formId'>>;
  createKycCriteria?: Resolver<Maybe<ResolversTypes['KycCriteria']>, ParentType, ContextType, RequireFields<MutationCreateKycCriteriaArgs, 'formId'>>;
  createOrganization?: Resolver<Maybe<ResolversTypes['Organization']>, ParentType, ContextType, RequireFields<MutationCreateOrganizationArgs, 'name'>>;
  createTokenCriteria?: Resolver<Maybe<ResolversTypes['TokenCriteria']>, ParentType, ContextType, RequireFields<MutationCreateTokenCriteriaArgs, 'formId'>>;
  updateAgreementCriteria?: Resolver<Maybe<ResolversTypes['AgreementCriteria']>, ParentType, ContextType, RequireFields<MutationUpdateAgreementCriteriaArgs, 'id'>>;
  updateAllowlistInitialData?: Resolver<Maybe<ResolversTypes['AllowlistInitialData']>, ParentType, ContextType, RequireFields<MutationUpdateAllowlistInitialDataArgs, 'id'>>;
  updateCouncil?: Resolver<Maybe<ResolversTypes['Council']>, ParentType, ContextType, RequireFields<MutationUpdateCouncilArgs, 'deployed' | 'id'>>;
  updateCouncilCreationForm?: Resolver<Maybe<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType, RequireFields<MutationUpdateCouncilCreationFormArgs, 'id'>>;
  updateElectionInitialData?: Resolver<Maybe<ResolversTypes['ElectionInitialData']>, ParentType, ContextType, RequireFields<MutationUpdateElectionInitialDataArgs, 'id'>>;
  updateKycCriteria?: Resolver<Maybe<ResolversTypes['KycCriteria']>, ParentType, ContextType, RequireFields<MutationUpdateKycCriteriaArgs, 'id'>>;
  updateOrganization?: Resolver<Maybe<ResolversTypes['Organization']>, ParentType, ContextType, RequireFields<MutationUpdateOrganizationArgs, 'id' | 'name'>>;
  updateTokenCriteria?: Resolver<Maybe<ResolversTypes['TokenCriteria']>, ParentType, ContextType, RequireFields<MutationUpdateTokenCriteriaArgs, 'id'>>;
};

export type OrganizationResolvers<ContextType = any, ParentType extends ResolversParentTypes['Organization'] = ResolversParentTypes['Organization']> = {
  councils?: Resolver<Array<Maybe<ResolversTypes['Council']>>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type QueryResolvers<ContextType = any, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = {
  council?: Resolver<Maybe<ResolversTypes['Council']>, ParentType, ContextType, RequireFields<QueryCouncilArgs, 'id'>>;
  councilCreationForm?: Resolver<Maybe<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType, RequireFields<QueryCouncilCreationFormArgs, 'id'>>;
  councilCreationForms?: Resolver<Maybe<Array<Maybe<ResolversTypes['CouncilCreationForm']>>>, ParentType, ContextType>;
  councils?: Resolver<Maybe<Array<Maybe<ResolversTypes['Council']>>>, ParentType, ContextType>;
  organization?: Resolver<Maybe<ResolversTypes['Organization']>, ParentType, ContextType, RequireFields<QueryOrganizationArgs, 'id'>>;
  organizations?: Resolver<Maybe<Array<Maybe<ResolversTypes['Organization']>>>, ParentType, ContextType>;
};

export type TokenCriteriaResolvers<ContextType = any, ParentType extends ResolversParentTypes['TokenCriteria'] = ResolversParentTypes['TokenCriteria']> = {
  form?: Resolver<Maybe<ResolversTypes['CouncilCreationForm']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['ID'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Resolvers<ContextType = any> = {
  AgreementCriteria?: AgreementCriteriaResolvers<ContextType>;
  AllowlistInitialData?: AllowlistInitialDataResolvers<ContextType>;
  Council?: CouncilResolvers<ContextType>;
  CouncilCreationForm?: CouncilCreationFormResolvers<ContextType>;
  ElectionInitialData?: ElectionInitialDataResolvers<ContextType>;
  KycCriteria?: KycCriteriaResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  Organization?: OrganizationResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  TokenCriteria?: TokenCriteriaResolvers<ContextType>;
};

