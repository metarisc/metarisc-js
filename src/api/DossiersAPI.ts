// File generated from our OpenAPI spec
import { Core, MetariscConfig } from "../core";
import { Utils } from "../utils";
import type { AxiosResponse } from "axios";
import { Client } from "../client";
import { Collection } from "../collection";
import { Contact } from '../model/Contact';
import { Derogation } from '../model/Derogation';
import { Dossier } from '../model/Dossier';
import { DossierAffectation } from '../model/DossierAffectation';
import { DossierBaseRattachement } from '../model/DossierBaseRattachement';
import { FilRougeMessage } from '../model/FilRougeMessage';
import { PieceJointe } from '../model/PieceJointe';
import { PorteConnaissanceMembre } from '../model/PorteConnaissanceMembre';
import { PrescriptionAnalyseDeRisque } from '../model/PrescriptionAnalyseDeRisque';
import { RapportEtude } from '../model/RapportEtude';
import { RapportVisite } from '../model/RapportVisite';
import { Essai } from '../model/Essai';
import { PermissionDossier } from '../model/PermissionDossier';
import { Tag } from '../model/Tag';
import { Workflow } from '../model/Workflow';

export class DossiersAPI extends Core {
    constructor(config: MetariscConfig, client?: Client) {
        super(config, client);
    }
    
    /**
     * Désarchiver le dossier.
     */
    deleteArchiverDossier(
        dossierId: string
    ) : Promise<AxiosResponse<void>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'DELETE',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/archiver'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Suppression d'un dossier a partir de son identifiant.
     */
    deleteDossier(
        dossierId: string
    ) : Promise<AxiosResponse<void>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'DELETE',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Dissocie un ERP secondaire du dossier. Les données de l'ERP (avis d'exploitation, dernière visite, prochaine visite, prescriptions) sont recalculées sans ce dossier. Sans effet si l'ERP n'est pas associé.
     */
    deleteErpAutresErpsDossier(
        dossierId: string,
        erpId: string
    ) : Promise<AxiosResponse<void>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString(), 'erp_id': (new String(erpId)).toString() };
        return this.request({
            method: 'DELETE',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/autres_erps/{erp_id}'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Liste des affectations du dossier.
     */
    getAffectationsDossier(
        dossierId: string
    ) : Promise<AxiosResponse<{data: DossierAffectation[]}>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/affectations'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Récupération de la liste des dérogations associées à un dossier spécifique.
     */
    getDerogationsDossier(
        dossierId: string
    ) : Promise<AxiosResponse<Derogation>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/derogations'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Récupération de l'ensemble des données d'un dossier.
     */
    getDossier(
        dossierId: string
    ) : Promise<AxiosResponse<Dossier>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                if (parsedData && parsedData.createur?.roles) {
                    parsedData.createur.roles = new Set(parsedData.createur.roles);
                }
                if (parsedData && parsedData.modules) {
                    parsedData.modules = new Set(parsedData.modules);
                }
                if (parsedData && parsedData.workflows_actifs) {
                    parsedData.workflows_actifs = new Set(parsedData.workflows_actifs);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.autres_activites) {
                    parsedData.erp.descriptif_technique.analyse_risque.autres_activites = new Set(parsedData.erp.descriptif_technique.analyse_risque.autres_activites);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.type_cloisonnement) {
                    parsedData.erp.descriptif_technique.analyse_risque.type_cloisonnement = new Set(parsedData.erp.descriptif_technique.analyse_risque.type_cloisonnement);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.type_de_chauffage) {
                    parsedData.erp.descriptif_technique.analyse_risque.type_de_chauffage = new Set(parsedData.erp.descriptif_technique.analyse_risque.type_de_chauffage);
                }
                return parsedData;
            }]
        });
    }
    
    /**
     * Récupération des essais réalisés d'un dossier de visite.
     */
    getEssaisDossier(
        dossierId: string
    ) : Promise<AxiosResponse<{data: Essai[]}>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/essais'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Ensemble des permissions de l'utilisateur connecté sur le dossier.
     */
    getPermissionsDossier(
        dossierId: string
    ) : Promise<AxiosResponse<{data: PermissionDossier[]}>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/permissions'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Récupération des détails du porté à connaissance des membres d'un dossier de type erp:porte_connaissance_membre.
     */
    getPorteConnaissanceMembreDossier(
        dossierId: string
    ) : Promise<AxiosResponse<PorteConnaissanceMembre>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/porte_connaissance_membre'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Récupération de la liste des prescriptions sur le rapport d'étude.
     */
    getPrescriptionsRapportEtudeDossier(
        dossierId: string
    ) : Promise<AxiosResponse<{data: PrescriptionAnalyseDeRisque[]}>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/rapport_etude/prescriptions'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Récupération des détails du rapport d'étude.
     */
    getRapportEtudeDossier(
        dossierId: string
    ) : Promise<AxiosResponse<RapportEtude>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/rapport_etude'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                if (parsedData && parsedData.analyse_risque?.autres_activites) {
                    parsedData.analyse_risque.autres_activites = new Set(parsedData.analyse_risque.autres_activites);
                }
                if (parsedData && parsedData.analyse_risque?.type_cloisonnement) {
                    parsedData.analyse_risque.type_cloisonnement = new Set(parsedData.analyse_risque.type_cloisonnement);
                }
                if (parsedData && parsedData.analyse_risque?.type_de_chauffage) {
                    parsedData.analyse_risque.type_de_chauffage = new Set(parsedData.analyse_risque.type_de_chauffage);
                }
                return parsedData;
            }]
        });
    }
    
    /**
     * Récupération des détails du rapport de visite.
     */
    getRapportVisiteDossier(
        dossierId: string
    ) : Promise<AxiosResponse<RapportVisite>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/rapport_visite'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Liste des rattachements du dossier.
     */
    getRattachementsDossier(
        dossierId: string
    ) : Promise<AxiosResponse<{data: DossierBaseRattachement[]}>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/rattachements'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Récupération de la liste des tags d'un dossier.
     */
    paginateDossierTags(
        dossierId: string
    ) : Promise<AxiosResponse<{data: Tag[]}>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/tags'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Récupération de la liste des contacts.
     */
    paginateDossierContacts(
        dossierId: string
    ) : Collection<Contact>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.collect({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/contacts'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Récupération de la liste des documents.
     */
    paginateDossierDocuments(
        dossierId: string
    ) : Collection<PieceJointe>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.collect({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/documents'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Récupération de la liste des dossiers selon des critères de recherche.
     */
    paginateDossiers(
        sort? : 'date_de_creation' | '-date_de_creation',
        objet? : string,
        erp? : string,
        pei? : string,
        type? : string | Array<string>,
        workflowActif? : 'analyse_de_risque' | 'validation' | 'arrivee_sis' | 'arrivee_sis_prev' | 'arrivee_secretariat_commission' | 'consultation_sis' | 'passage_commission' | 'relecture_secretariat' | 'validation_rapporteur' | 'visite' | 'arrivee_secretariat' | 'workflow' | 'reception_de_travaux_en_attente',
        affecte? : string,
        enveloppe? : string,
        numeroUrba? : string,
        estParent? : boolean,
        metariscDossierId? : string
    ) : Collection<Dossier>
    {
        const pathVariable = { };
        return this.collect({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers'),
            params: Utils.payloadFilter({
                'sort': sort === undefined ? undefined : (new String(sort)).toString(), 
                'objet': objet === undefined ? undefined : (new String(objet)).toString(), 
                'erp': erp === undefined ? undefined : (new String(erp)).toString(), 
                'pei': pei === undefined ? undefined : (new String(pei)).toString(), 
                'type': type === undefined ? undefined : (new String(type)).toString(), 
                'workflow_actif': workflowActif === undefined ? undefined : (new String(workflowActif)).toString(), 
                'affecte': affecte === undefined ? undefined : (new String(affecte)).toString(), 
                'enveloppe': enveloppe === undefined ? undefined : (new String(enveloppe)).toString(), 
                'numero_urba': numeroUrba === undefined ? undefined : (new String(numeroUrba)).toString(), 
                'est_parent': estParent === undefined ? undefined : (new String(estParent)).toString(), 
                'metarisc_dossier_id': metariscDossierId === undefined ? undefined : (new String(metariscDossierId)).toString()
            }),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Consulter l'espace d'échange pour le suivi du dossier.
     */
    paginateDossierFilRouge(
        dossierId: string
    ) : Collection<FilRougeMessage>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.collect({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/fil_rouge'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Récupération de la liste des workflows d'un dossier.
     */
    paginateDossierWorkflows(
        dossierId: string
    ) : Collection<Workflow>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.collect({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/workflows'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Mise à jour du porté à connaissance des membres d'un dossier de type erp:porte_connaissance_membre en définissant les valeurs des paramètres transmis. Tous les paramètres non fournis resteront inchangés.
     */
    patchPorteConnaissanceMembreDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<PorteConnaissanceMembre>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'PATCH',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/porte_connaissance_membre'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Mise à jour du rapport d'étude en définissant les valeurs des paramètres transmis. Tous les paramètres non fournis resteront inchangés.
     */
    patchRapportEtudeDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<RapportEtude>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'PATCH',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/rapport_etude'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                if (parsedData && parsedData.analyse_risque?.autres_activites) {
                    parsedData.analyse_risque.autres_activites = new Set(parsedData.analyse_risque.autres_activites);
                }
                if (parsedData && parsedData.analyse_risque?.type_cloisonnement) {
                    parsedData.analyse_risque.type_cloisonnement = new Set(parsedData.analyse_risque.type_cloisonnement);
                }
                if (parsedData && parsedData.analyse_risque?.type_de_chauffage) {
                    parsedData.analyse_risque.type_de_chauffage = new Set(parsedData.analyse_risque.type_de_chauffage);
                }
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Mise à jour du rapport de visite en définissant les valeurs des paramètres transmis. Tous les paramètres non fournis resteront inchangés.
     */
    patchRapportVisiteDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<RapportVisite>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'PATCH',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/rapport_visite'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Ajoute une affectation à un dossier. Vous pouvez affecter plusieurs personnes au dossier, y compris vous-même. Cela permet de débloquer des droits spécifiques sur le traitement du dossier.
     */
    postAffectationsDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<DossierAffectation>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/affectations'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                if (parsedData && parsedData.utilisateur?.roles) {
                    parsedData.utilisateur.roles = new Set(parsedData.utilisateur.roles);
                }
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Associe un ERP secondaire au dossier sans modifier son ERP principal. Le dossier apparaît dans la liste des dossiers de cet ERP et l'impacte comme son ERP principal (avis d'exploitation, dernière visite, prochaine visite, prescriptions). Sans effet si l'ERP est déjà associé.
     */
    postAutresErpsDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<Dossier>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/autres_erps'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                if (parsedData && parsedData.createur?.roles) {
                    parsedData.createur.roles = new Set(parsedData.createur.roles);
                }
                if (parsedData && parsedData.modules) {
                    parsedData.modules = new Set(parsedData.modules);
                }
                if (parsedData && parsedData.workflows_actifs) {
                    parsedData.workflows_actifs = new Set(parsedData.workflows_actifs);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.autres_activites) {
                    parsedData.erp.descriptif_technique.analyse_risque.autres_activites = new Set(parsedData.erp.descriptif_technique.analyse_risque.autres_activites);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.type_cloisonnement) {
                    parsedData.erp.descriptif_technique.analyse_risque.type_cloisonnement = new Set(parsedData.erp.descriptif_technique.analyse_risque.type_cloisonnement);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.type_de_chauffage) {
                    parsedData.erp.descriptif_technique.analyse_risque.type_de_chauffage = new Set(parsedData.erp.descriptif_technique.analyse_risque.type_de_chauffage);
                }
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Ajout d'un contact.
     */
    postContactsDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<Contact>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/contacts'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Mise a jour d'une dérogation dans un dossier.
     */
    postDerogationsDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<Derogation>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/derogations'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Ajout d'un document.
     */
    postDocumentsDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<PieceJointe>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/documents'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Modification d'un dossier existant en définissant les valeurs des paramètres transmis. Tous les paramètres non fournis resteront inchangés.
     */
    patchDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<Dossier>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                if (parsedData && parsedData.createur?.roles) {
                    parsedData.createur.roles = new Set(parsedData.createur.roles);
                }
                if (parsedData && parsedData.modules) {
                    parsedData.modules = new Set(parsedData.modules);
                }
                if (parsedData && parsedData.workflows_actifs) {
                    parsedData.workflows_actifs = new Set(parsedData.workflows_actifs);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.autres_activites) {
                    parsedData.erp.descriptif_technique.analyse_risque.autres_activites = new Set(parsedData.erp.descriptif_technique.analyse_risque.autres_activites);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.type_cloisonnement) {
                    parsedData.erp.descriptif_technique.analyse_risque.type_cloisonnement = new Set(parsedData.erp.descriptif_technique.analyse_risque.type_cloisonnement);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.type_de_chauffage) {
                    parsedData.erp.descriptif_technique.analyse_risque.type_de_chauffage = new Set(parsedData.erp.descriptif_technique.analyse_risque.type_de_chauffage);
                }
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Crée un dossier de type ERP sans le rattacher à un ERP. Le rattachement pourra être effectué ultérieurement.
     */
    post(
        params : any
    ) : Promise<AxiosResponse<Dossier>>
    {
        const pathVariable = { };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                if (parsedData && parsedData.createur?.roles) {
                    parsedData.createur.roles = new Set(parsedData.createur.roles);
                }
                if (parsedData && parsedData.modules) {
                    parsedData.modules = new Set(parsedData.modules);
                }
                if (parsedData && parsedData.workflows_actifs) {
                    parsedData.workflows_actifs = new Set(parsedData.workflows_actifs);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.autres_activites) {
                    parsedData.erp.descriptif_technique.analyse_risque.autres_activites = new Set(parsedData.erp.descriptif_technique.analyse_risque.autres_activites);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.type_cloisonnement) {
                    parsedData.erp.descriptif_technique.analyse_risque.type_cloisonnement = new Set(parsedData.erp.descriptif_technique.analyse_risque.type_cloisonnement);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.type_de_chauffage) {
                    parsedData.erp.descriptif_technique.analyse_risque.type_de_chauffage = new Set(parsedData.erp.descriptif_technique.analyse_risque.type_de_chauffage);
                }
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Ajoute un message dans le fil rouge d'un dossier pour l'utilisateur connecté.
     */
    postFilRougeDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<FilRougeMessage>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/fil_rouge'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                if (parsedData && parsedData.auteur?.roles) {
                    parsedData.auteur.roles = new Set(parsedData.auteur.roles);
                }
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Mise à jour du porté à connaissance des membres d'un dossier de type erp:porte_connaissance_membre en définissant les valeurs des paramètres transmis. Tous les paramètres non fournis resteront inchangés.
     */
    postPorteConnaissanceMembreDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<PorteConnaissanceMembre>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/porte_connaissance_membre'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Ajout d'une prescription sur le rapport d'étude.
     */
    postPrescriptionsRapportEtudeDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<PrescriptionAnalyseDeRisque>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/rapport_etude/prescriptions'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Mise à jour du rapport d'étude en définissant les valeurs des paramètres transmis. Tous les paramètres non fournis resteront inchangés.
     */
    postRapportEtudeDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<RapportEtude>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/rapport_etude'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                if (parsedData && parsedData.analyse_risque?.autres_activites) {
                    parsedData.analyse_risque.autres_activites = new Set(parsedData.analyse_risque.autres_activites);
                }
                if (parsedData && parsedData.analyse_risque?.type_cloisonnement) {
                    parsedData.analyse_risque.type_cloisonnement = new Set(parsedData.analyse_risque.type_cloisonnement);
                }
                if (parsedData && parsedData.analyse_risque?.type_de_chauffage) {
                    parsedData.analyse_risque.type_de_chauffage = new Set(parsedData.analyse_risque.type_de_chauffage);
                }
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Mise à jour du rapport de visite en définissant les valeurs des paramètres transmis. Tous les paramètres non fournis resteront inchangés.
     */
    postRapportVisiteDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<RapportVisite>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/rapport_visite'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Ajoute un rattachement à un dossier. Vous pouvez rattacher plusieurs dossiers à un dossier.
     */
    postRattachementsDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<DossierBaseRattachement>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/rattachements'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                if (parsedData && parsedData.dossier_enfant.createur?.roles) {
                    parsedData.dossier_enfant.createur.roles = new Set(parsedData.dossier_enfant.createur.roles);
                }
                if (parsedData && parsedData.dossier_enfant.modules) {
                    parsedData.dossier_enfant.modules = new Set(parsedData.dossier_enfant.modules);
                }
                if (parsedData && parsedData.dossier_enfant.workflows_actifs) {
                    parsedData.dossier_enfant.workflows_actifs = new Set(parsedData.dossier_enfant.workflows_actifs);
                }
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Réorganiser les numéros d'ordre des prescriptions du rapport d'étude. Cela permet de mettre à jour simplement les numéros d'ordre des prescriptions du rapport d'étude.
     */
    postReorganiserPrescriptionsRapportEtudeDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<{data: PrescriptionAnalyseDeRisque[]}>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/rapport_etude/prescriptions/reorganiser'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Permet de remplacer les tags d'un dossier existant par les valeurs transmis. Si un tableau vide est envoyé, les tags seront réinitialisés.
     */
    postTagsDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<{data: Tag[]}>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/tags'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Archiver le dossier.
     */
    putArchiverDossier(
        dossierId: string
    ) : Promise<AxiosResponse<void>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'PUT',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/archiver'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }]
        });
    }
    
    /**
     * Rattache au dossier un ERP de la même organisation. Cette opération concerne uniquement les dossiers ERP non encore rattachés. Répéter la requête avec le même ERP est sans effet ; un dossier déjà rattaché à un autre ERP ne peut pas être modifié par cette opération.
     */
    putErpDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<Dossier>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'PUT',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/erp'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                if (parsedData && parsedData.createur?.roles) {
                    parsedData.createur.roles = new Set(parsedData.createur.roles);
                }
                if (parsedData && parsedData.modules) {
                    parsedData.modules = new Set(parsedData.modules);
                }
                if (parsedData && parsedData.workflows_actifs) {
                    parsedData.workflows_actifs = new Set(parsedData.workflows_actifs);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.autres_activites) {
                    parsedData.erp.descriptif_technique.analyse_risque.autres_activites = new Set(parsedData.erp.descriptif_technique.analyse_risque.autres_activites);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.type_cloisonnement) {
                    parsedData.erp.descriptif_technique.analyse_risque.type_cloisonnement = new Set(parsedData.erp.descriptif_technique.analyse_risque.type_cloisonnement);
                }
                if (parsedData && parsedData.erp.descriptif_technique.analyse_risque?.type_de_chauffage) {
                    parsedData.erp.descriptif_technique.analyse_risque.type_de_chauffage = new Set(parsedData.erp.descriptif_technique.analyse_risque.type_de_chauffage);
                }
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Mise à jour des essais réalisés en définissant les valeurs des paramètres transmis.
     */
    putEssaisDossier(
        dossierId: string,
        params : any
    ) : Promise<AxiosResponse<{data: Essai[]}>>
    {
        const pathVariable = { 'dossier_id': (new String(dossierId)).toString() };
        return this.request({
            method: 'PUT',
            endpoint: Utils.constructPath(pathVariable, '/dossiers/{dossier_id}/essais'),
            transformResponse: [(data, _headers, status) => {
                if (!data) return data;
                if (status !== undefined && status >= 400) {
                    // Réponse d'erreur : on tente de parser le JSON (ex: application/problem+json)
                    // pour que error.response.data soit exploitable, sinon on garde le corps brut.
                    try {
                        return JSON.parse(data);
                    } catch {
                        return data;
                    }
                }
                const parsedData = JSON.parse(data);
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
}
