# -*- coding: utf-8 -*-
{
    'name': 'Cyber Odoo Studio',
    'summary': 'Makes the Odoo Studio button evade pointer interactions',
    'version': '15.0.1.0.0',
    'author': 'Cyber',
    'license': 'Other proprietary',
    'maintainer': 'Cyber',
    'category': 'Extra Tools',
    'depends': ['web_studio'],
    'description': """Cyber Odoo Studio keeps the Studio button visible but evasive.

     30.06.2026 - Init V18
     03.07.2026 - Backport for Odoo 15

    """,
    'assets': {
        'web.assets_backend': [
            'cyber_odoo_studio/static/src/js/cyber_odoo_studio.js',
            'cyber_odoo_studio/static/src/scss/cyber_odoo_studio.scss',
        ],
        'web.assets_qweb': [
            'cyber_odoo_studio/static/src/xml/cyber_odoo_studio.xml',
        ],
    },
    'installable': True,
}