import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureCdnCdnwebapplicationfirewall implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure CDN Cdnwebapplicationfirewall',
                name: 'N8nDevAzureCdnCdnwebapplicationfirewall',
                icon: { light: 'file:./azure-cdn-cdnwebapplicationfirewall.png', dark: 'file:./azure-cdn-cdnwebapplicationfirewall.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'APIs for Azure CDN WAF rule management',
                defaults: { name: 'Azure CDN Cdnwebapplicationfirewall' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureCdnCdnwebapplicationfirewallApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
