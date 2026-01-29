"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrintixCloudPrint = void 0;
const PrinterDescription_1 = require("./descriptions/PrinterDescription");
const UserDescription_1 = require("./descriptions/UserDescription");
const SiteDescription_1 = require("./descriptions/SiteDescription");
const NetworkDescription_1 = require("./descriptions/NetworkDescription");
const GroupDescription_1 = require("./descriptions/GroupDescription");
const JobDescription_1 = require("./descriptions/JobDescription");
const SNMPDescription_1 = require("./descriptions/SNMPDescription");
class PrintixCloudPrint {
    constructor() {
        this.description = {
            displayName: 'Printix Cloud Print',
            name: 'printixCloudPrint',
            icon: 'file:Printix.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
            description: 'Interact with Printix Cloud Print API',
            defaults: {
                name: 'Printix Cloud Print',
            },
            usableAsTool: true,
            inputs: ["main"],
            outputs: ["main"],
            credentials: [
                {
                    name: 'printixCloudPrintOAuth2Api',
                    required: true,
                },
            ],
            requestDefaults: {
                baseURL: '={{$credentials.baseUrl}}',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
            },
            properties: [
                {
                    displayName: 'Resource',
                    name: 'resource',
                    type: 'options',
                    noDataExpression: true,
                    options: [
                        {
                            name: 'Group',
                            value: 'group',
                        },
                        {
                            name: 'Job',
                            value: 'job',
                        },
                        {
                            name: 'Network',
                            value: 'network',
                        },
                        {
                            name: 'Printer',
                            value: 'printer',
                        },
                        {
                            name: 'Site',
                            value: 'site',
                        },
                        {
                            name: 'SNMP',
                            value: 'snmp',
                        },
                        {
                            name: 'User',
                            value: 'user',
                        },
                    ],
                    default: 'printer',
                },
                ...PrinterDescription_1.printerOperations,
                ...PrinterDescription_1.printerFields,
                ...SiteDescription_1.siteOperations,
                ...SiteDescription_1.siteFields,
                ...UserDescription_1.userOperations,
                ...UserDescription_1.userFields,
                ...NetworkDescription_1.networkOperations,
                ...NetworkDescription_1.networkFields,
                ...GroupDescription_1.groupOperations,
                ...GroupDescription_1.groupFields,
                ...JobDescription_1.jobOperations,
                ...JobDescription_1.jobFields,
                ...SNMPDescription_1.snmpOperations,
                ...SNMPDescription_1.snmpFields,
            ],
        };
    }
}
exports.PrintixCloudPrint = PrintixCloudPrint;
//# sourceMappingURL=PrintixCloudPrint.node.js.map