import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'aiux-acl|x-1738935-incident-producer|read|incident-producer-authenticated': {
                        table: 'sys_security_acl'
                        id: 'dc5a2c7134fd4ea2b8757c4780324afd'
                    }
                    'aiux-acl|x-1738935-my-first-incident-create-page|read|incident-create-authenticated': {
                        table: 'sys_security_acl'
                        id: '01be1f3493de4ce089347b63905c1f9a'
                    }
                    'aiux-color-swatch|my-first-app': {
                        table: 'sys_aix_color_swatch'
                        id: '1deab0da40140a8f68a41f00bf577b12'
                    }
                    'aiux-experience-page-rel|x-1738935-my-first-home-page': {
                        table: 'sys_aix_experience_page_rel'
                        id: '33c9161d9b1e93db838c763d2379fc5e'
                    }
                    'aiux-experience-page-rel|x-1738935-my-first-incident-create-page': {
                        table: 'sys_aix_experience_page_rel'
                        id: '6e0f1dd53cae9a112f014089b2bd68ac'
                    }
                    'aiux-experience-page-rel|x-1738935-my-first-incidents-page': {
                        table: 'sys_aix_experience_page_rel'
                        id: '25ef3140b591eb3fd6c437adf5c16869'
                    }
                    'aiux-experience-prop|appHeadCss': {
                        table: 'sys_aix_experience_properties'
                        id: '1cecb0c939429513c358f346b121a835'
                    }
                    'aiux-experience-prop|appPlatform': {
                        table: 'sys_aix_experience_properties'
                        id: '8663eb931a52cb8441d36fdbb064ae29'
                    }
                    'aiux-experience-prop|appTailwindCss': {
                        table: 'sys_aix_experience_properties'
                        id: '80f1fe843b878b480df0686bf22294ab'
                    }
                    'aiux-experience|my-first-app': {
                        table: 'sys_aix_experience'
                        id: 'f6dbe3c37a13b461ac2f5496783817ef'
                    }
                    'aiux-layout-widget|lifecycle': {
                        table: 'sys_aix_widget'
                        id: '2ff27458dd072d85760a43dc29c4a16a'
                    }
                    'aiux-page-widget|x-1738935-my-first-home-page': {
                        table: 'sys_aix_widget'
                        id: 'e5bcaf7af29779b2df2b575fd30e5c17'
                    }
                    'aiux-page-widget|x-1738935-my-first-incident-create-page': {
                        table: 'sys_aix_widget'
                        id: 'adaa800be6d7476ce0dc69dafd3cfa23'
                    }
                    'aiux-page-widget|x-1738935-my-first-incidents-page': {
                        table: 'sys_aix_widget'
                        id: '5797182036b196ac5feadb6ae320a161'
                    }
                    'aiux-page|x-1738935-my-first-home-page': {
                        table: 'sys_aix_page'
                        id: '92fc6dd850358d4727775e67e05ba3c3'
                    }
                    'aiux-page|x-1738935-my-first-incident-create-page': {
                        table: 'sys_aix_page'
                        id: '04290b3dad09920b0995048c85b04e53'
                    }
                    'aiux-page|x-1738935-my-first-incidents-page': {
                        table: 'sys_aix_page'
                        id: '513ebcca8ec8c260881633b0246c68aa'
                    }
                    'aiux-project|x_1738935_my_first_my_first_app': {
                        table: 'sys_aix_project'
                        id: 'bfbae1711461a2023fcbb1dd97e6b87b'
                    }
                    'aiux-theme|my-first-app': {
                        table: 'sys_aix_theme'
                        id: '7c77b81d6645b7c205884b041d99295b'
                    }
                    'aiux-widget|aiux-hello-world': {
                        table: 'sys_aix_widget'
                        id: '7484d74548fbac553b88cf784bdf5d86'
                    }
                    'aiux-widget|x-1738935-incident-producer': {
                        table: 'sys_aix_widget'
                        id: '0fd6653d02d9bee1ea8646e7ac62062d'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'fcddfab6eecb43daa3a597c8be809983'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'f802354d08b547538e9d4bb86607612b'
                    }
                    'sys-analytics-app|my-first-app': {
                        table: 'sys_analytics_app'
                        id: 'f2a94f0e2e6f1d1cec3ed6829322d8b2'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact'
                        id: '259e67179ab24afcbffcaba66802775f'
                        key: {
                            name: 'aiux-source bfbae1711461a2023fcbb1dd97e6b87b'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '3f83790c7b7847e6bae18a1f4fa8ee04'
                        key: {
                            application_file: 'bfbae1711461a2023fcbb1dd97e6b87b'
                            source_artifact: '259e67179ab24afcbffcaba66802775f'
                        }
                    },
                ]
            }
        }
    }
}
