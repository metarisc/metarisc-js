// File generated from our OpenAPI spec
import { Core, MetariscConfig } from "../core";
import { Utils } from "../utils";
import type { AxiosResponse } from "axios";
import { Client } from "../client";
import { GroupeDossiers } from '../model/GroupeDossiers';

export class GroupesDeDossiersAPI extends Core {
    constructor(config: MetariscConfig, client?: Client) {
        super(config, client);
    }
    
    /**
     * Suppression d'un groupe de dossiers (cette opération n'impacte pas les dossiers liés).
     */
    deleteGroupeDossiers(
        groupeDossiersId: string
    ) : Promise<AxiosResponse<void>>
    {
        const pathVariable = { 'groupe_dossiers_id': (new String(groupeDossiersId)).toString() };
        return this.request({
            method: 'DELETE',
            endpoint: Utils.constructPath(pathVariable, '/groupe_dossiers/{groupe_dossiers_id}'),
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
     * Récupération de l'ensemble des données d'un groupe de dossiers.
     */
    getGroupeDossiers(
        groupeDossiersId: string
    ) : Promise<AxiosResponse<GroupeDossiers>>
    {
        const pathVariable = { 'groupe_dossiers_id': (new String(groupeDossiersId)).toString() };
        return this.request({
            method: 'GET',
            endpoint: Utils.constructPath(pathVariable, '/groupe_dossiers/{groupe_dossiers_id}'),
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
     * Mise à jour d'un groupe de dossiers.
     */
    patchGroupeDossiers(
        groupeDossiersId: string,
        params : any
    ) : Promise<AxiosResponse<GroupeDossiers>>
    {
        const pathVariable = { 'groupe_dossiers_id': (new String(groupeDossiersId)).toString() };
        return this.request({
            method: 'PATCH',
            endpoint: Utils.constructPath(pathVariable, '/groupe_dossiers/{groupe_dossiers_id}'),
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
     * Création d'un nouveau groupe de dossiers.
     */
    post(
        params : any
    ) : Promise<AxiosResponse<GroupeDossiers>>
    {
        const pathVariable = { };
        return this.request({
            method: 'POST',
            endpoint: Utils.constructPath(pathVariable, '/groupe_dossiers'),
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
