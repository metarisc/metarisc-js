// File generated from our OpenAPI spec
import { Core, MetariscConfig } from "../core";
import { Utils } from "../utils";
import type { AxiosResponse } from "axios";
import { Client } from "../client";
import { Collection } from "../collection";
import { CommissionPassageMembre } from '../model/CommissionPassageMembre';
import { DossierAffectation } from '../model/DossierAffectation';
import { PassageCommission } from '../model/PassageCommission';
import { PassageCommissionDossier } from '../model/PassageCommissionDossier';

export class DatesPassageCommissionAPI extends Core {
    constructor(config: MetariscConfig, client?: Client) {
        super(config, client);
    }
    
    /**
     * Suppression d'un membre au passage en commission existant.
     */
    deleteMembreMembresDate(
        dateId: string,
        membreId: string
    ) : Promise<AxiosResponse<void>>
    {
        const pathVariable = { 'date_id': (new String(dateId)).toString(), 'membre_id': (new String(membreId)).toString() };
        return this.request({
            method: 'DELETE',
            endpoint: Utils.constructPath(pathVariable, '/dates_passage_commission/{date_id}/membres/{membre_id}'),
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
     * Liste des affectations d'une date de passage en commission.
     */
    getAffectationsDate(
        dateId: string
    ) : Promise<AxiosResponse<{data: DossierAffectation[]}>>
    {
        const pathVariable = { 'date_id': (new String(dateId)).toString() };
        return this.request({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dates_passage_commission/{date_id}/affectations'),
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
     * Le compte rendu global est un document représentant la synthèse des avis et des échanges de tous les dossiers à l'ordre du jour d'une commission, en se basant sur le modèle de rapport de l'organisation. La génération du PDF est une opération qui peut être longue, en fonction de la taille et du nombre d'éléments à exporter.
     */
    getCompteRenduGlobalPdfDate(
        dateId: string
    ) : Promise<AxiosResponse<Blob>>
    {
        const pathVariable = { 'date_id': (new String(dateId)).toString() };
        return this.request({
            method: 'GET',
            responseType: 'blob',
            endpoint: Utils.constructPath(pathVariable, '/dates_passage_commission/{date_id}/compte_rendu_global_pdf')
        });
    }
    
    /**
     * L'export de la convocation des membres est une opération qui permet de récupérer un fichier PDF contenant la convocation pour une date de passage en commission. Le PDF généré est un document de synthèse qui reprend les informations de la commission, en se basant sur le modèle de rapport de l'organisation. La génération du PDF est une opération qui peut être longue, en fonction de la taille et du nombre d'éléments à exporter.
     */
    getConvocationPdfDate(
        dateId: string
    ) : Promise<AxiosResponse<Blob>>
    {
        const pathVariable = { 'date_id': (new String(dateId)).toString() };
        return this.request({
            method: 'GET',
            responseType: 'blob',
            endpoint: Utils.constructPath(pathVariable, '/dates_passage_commission/{date_id}/convocation_pdf')
        });
    }
    
    /**
     * Récupération d'une date de passage en commission.
     */
    getCommissionDate(
        dateId: string
    ) : Promise<AxiosResponse<PassageCommission>>
    {
        const pathVariable = { 'date_id': (new String(dateId)).toString() };
        return this.request({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dates_passage_commission/{date_id}'),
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
     * Récupération d'une liste de dossiers à l'ordre du jour liés à une date de passage en commission.
     */
    paginateDateMembres(
        dateId: string
    ) : Collection<CommissionPassageMembre>
    {
        const pathVariable = { 'date_id': (new String(dateId)).toString() };
        return this.collect({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dates_passage_commission/{date_id}/membres'),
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
     * Récupération d'une liste de dossiers à l'ordre du jour liés à une date de passage en commission.
     */
    paginateCommissionDateDossiers(
        dateId: string,
        sort? : 'numero_proces_verbal' | '-numero_proces_verbal',
        numeroProcesVerbal? : string
    ) : Collection<PassageCommissionDossier>
    {
        const pathVariable = { 'date_id': (new String(dateId)).toString() };
        return this.collect({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/dates_passage_commission/{date_id}/ordre_du_jour'),
            params: Utils.payloadFilter({
                'sort': sort === undefined ? undefined : (new String(sort)).toString(), 
                'numero_proces_verbal': numeroProcesVerbal === undefined ? undefined : (new String(numeroProcesVerbal)).toString()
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
     * Modification d'une date de passage en commission. Cette opération permet de modifier une date de passage en commission.
     */
    patchDate(
        dateId: string,
        params : any
    ) : Promise<AxiosResponse<PassageCommission>>
    {
        const pathVariable = { 'date_id': (new String(dateId)).toString() };
        return this.request({
            method: 'PATCH',
            endpoint: Utils.constructPath(pathVariable, '/dates_passage_commission/{date_id}'),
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
     * Mise à jour d'un membre à l'ordre du jour d'un passage en commission.
     */
    patchMembreMembresDate(
        dateId: string,
        membreId: string,
        params : any
    ) : Promise<AxiosResponse<CommissionPassageMembre>>
    {
        const pathVariable = { 'date_id': (new String(dateId)).toString(), 'membre_id': (new String(membreId)).toString() };
        return this.request({
            method: 'PATCH',
            endpoint: Utils.constructPath(pathVariable, '/dates_passage_commission/{date_id}/membres/{membre_id}'),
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
     * Ajoute une affectation à une date de passage en commission. Vous pouvez affecter plusieurs personnes à une date de passage en commission, y compris vous-même. Cela permet de débloquer des droits spécifiques sur le traitement du passage en commission.
     */
    postAffectationsDate(
        dateId: string,
        params : any
    ) : Promise<AxiosResponse<DossierAffectation>>
    {
        const pathVariable = { 'date_id': (new String(dateId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dates_passage_commission/{date_id}/affectations'),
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
     * Ajoute plusieurs dossiers à l'ordre du jour d'un passage en commission. L'ajout est atomique : si un dossier ne peut pas être ajouté, aucun dossier de la demande n'est ajouté.
     */
    postAjoutsOrdreDuJourDate(
        dateId: string,
        params : any
    ) : Promise<AxiosResponse<{data: PassageCommissionDossier[]}>>
    {
        const pathVariable = { 'date_id': (new String(dateId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dates_passage_commission/{date_id}/ordre_du_jour/ajouts'),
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
     * Ajout d'un membre dans le passage en commission.
     */
    postMembresDate(
        dateId: string,
        params : any
    ) : Promise<AxiosResponse<CommissionPassageMembre>>
    {
        const pathVariable = { 'date_id': (new String(dateId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dates_passage_commission/{date_id}/membres'),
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
     * Ajout d'un dossier à l'ordre du jour d'un passage en commission.
     */
    postOrdreDuJourDate(
        dateId: string,
        params : any
    ) : Promise<AxiosResponse<PassageCommissionDossier>>
    {
        const pathVariable = { 'date_id': (new String(dateId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dates_passage_commission/{date_id}/ordre_du_jour'),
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
                if (parsedData && parsedData.dossier.createur?.roles) {
                    parsedData.dossier.createur.roles = new Set(parsedData.dossier.createur.roles);
                }
                if (parsedData && parsedData.dossier.modules) {
                    parsedData.dossier.modules = new Set(parsedData.dossier.modules);
                }
                if (parsedData && parsedData.dossier.workflows_actifs) {
                    parsedData.dossier.workflows_actifs = new Set(parsedData.dossier.workflows_actifs);
                }
                if (parsedData && parsedData.dossier.erp.descriptif_technique.analyse_risque?.autres_activites) {
                    parsedData.dossier.erp.descriptif_technique.analyse_risque.autres_activites = new Set(parsedData.dossier.erp.descriptif_technique.analyse_risque.autres_activites);
                }
                if (parsedData && parsedData.dossier.erp.descriptif_technique.analyse_risque?.type_cloisonnement) {
                    parsedData.dossier.erp.descriptif_technique.analyse_risque.type_cloisonnement = new Set(parsedData.dossier.erp.descriptif_technique.analyse_risque.type_cloisonnement);
                }
                if (parsedData && parsedData.dossier.erp.descriptif_technique.analyse_risque?.type_de_chauffage) {
                    parsedData.dossier.erp.descriptif_technique.analyse_risque.type_de_chauffage = new Set(parsedData.dossier.erp.descriptif_technique.analyse_risque.type_de_chauffage);
                }
                return parsedData;
            }],
            body: Utils.payloadFilter(params)
        });
    }
    
    /**
     * Reprogrammation d'une date de passage en commission. Cette opération permet de reprogrammer une date de passage en commission. La date de début et la date de fin du passage en commission programmée sont modifiées. Si des dossier sont déjà associés à cette date de passage en commission, alors ces dossiers devront être reprogrammés car l'ordre du jour sera réinitialisé.
     */
    postReprogrammerDate(
        dateId: string,
        params : any
    ) : Promise<AxiosResponse<PassageCommission>>
    {
        const pathVariable = { 'date_id': (new String(dateId)).toString() };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/dates_passage_commission/{date_id}/reprogrammer'),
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
