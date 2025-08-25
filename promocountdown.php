<?php
/**
* 2007-2025 Meliks Lab
*
* NOTICE OF LICENSE
*
* This source file is subject to the Academic Free License (AFL 3.0)
* that is bundled with this package in the file LICENSE.txt.
* It is also available through the world-wide-web at this URL:
* http://opensource.org/licenses/afl-3.0.php
* If you did not receive a copy of the license and are unable to
* obtain it through the world-wide-web, please send an email
* to license@prestashop.com so we can send you a copy immediately.
*
* DISCLAIMER
*
* Do not edit or add to this file if you wish to upgrade PrestaShop to newer
* versions in the future. If you wish to customize PrestaShop for your
* needs please refer to http://www.prestashop.com for more information.
*
*  @author    Meliks Lab <contact@prestashop.com>
*  @copyright 2007-2025 Meliks Lab
*  @license   http://opensource.org/licenses/afl-3.0.php  Academic Free License (AFL 3.0)
*  International Registered Trademark & Property of Meliks Lab
*/

if (!defined('_PS_VERSION_')) {
    exit;
}

class Promocountdown extends Module
{
    protected $config_form = false;

    public function __construct()
    {
        $this->name = 'promocountdown';
        $this->tab = 'front_office_features';
        $this->version = '1.0.1';
        $this->author = 'Meliks Lab';
        $this->need_instance = 0;
        $this->bootstrap = true;

        parent::__construct();

        $this->displayName = $this->l('Promo countdown');
        $this->description = $this->l('Display a countdown on active promotions');

        $this->confirmUninstall = $this->l('');

        $this->ps_versions_compliancy = array('min' => '1.7', 'max' => _PS_VERSION_);
    }

  
    public function install()
    {

        return parent::install() &&
            $this->registerHook('header') &&
            $this->registerHook('displayProductAdditionalInfo') &&
            $this->registerHook('displayHeader');
    }

    public function uninstall()
    {
        return parent::uninstall();
    }


    public function hookDisplayHeader($params)
    {
        $this->context->controller->addCSS($this->_path.'views/css/promocountdown.css');
        $this->context->controller->addJS($this->_path.'views/js/promocountdown.js');
    }


       public function hookDisplayProductAdditionalInfo($params)
    {
        $product = $params['product'];
        $id_product = (int)$product['id_product'];
        
        // check for products not available_for_order
        if (!$product['available_for_order']) {
            return '';
        }
        
        // Get product promotions
        $promo_end_date = $this->getProductPromoEndDate($id_product);
        
        // If not active offer, don't show
        if (!$promo_end_date) {
            return '';
        }

        $this->context->smarty->assign([
            'promo_end_date' => $promo_end_date,
            'promo_end_timestamp' => strtotime($promo_end_date) * 1000, // Para JavaScript
            'module_dir' => $this->_path
        ]);

        return $this->display(__FILE__, 'countdown.tpl');
    }

    /**
     * Get offer date
     */
    private function getProductPromoEndDate($id_product)
    {
        $sql = new DbQuery();
        $sql->select('sp.to as end_date');
        $sql->from('specific_price', 'sp');
        $sql->where('sp.id_product = ' . (int)$id_product);
        $sql->where('sp.from <= NOW()');
        $sql->where('sp.to >= NOW()');
        $sql->where('sp.to != "0000-00-00 00:00:00"');
        $sql->where('(sp.reduction > 0 OR sp.price != -1.000000)');
        $sql->orderBy('sp.to ASC');
        
        $result = Db::getInstance()->getRow($sql);
        
        return ($result && $result['end_date'] != '0000-00-00 00:00:00') ? $result['end_date'] : false;
    }


}
