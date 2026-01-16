import AccountController from './AccountController'
import ShipmentController from './ShipmentController'
import HouseBillController from './HouseBillController'
import PortController from './PortController'
import CustomerController from './CustomerController'
import SupplierController from './SupplierController'
import ShipperController from './ShipperController'
import LineController from './LineController'
import AgentController from './AgentController'
import VesselController from './VesselController'
import Settings from './Settings'
const Controllers = {
    AccountController: Object.assign(AccountController, AccountController),
ShipmentController: Object.assign(ShipmentController, ShipmentController),
HouseBillController: Object.assign(HouseBillController, HouseBillController),
PortController: Object.assign(PortController, PortController),
CustomerController: Object.assign(CustomerController, CustomerController),
SupplierController: Object.assign(SupplierController, SupplierController),
ShipperController: Object.assign(ShipperController, ShipperController),
LineController: Object.assign(LineController, LineController),
AgentController: Object.assign(AgentController, AgentController),
VesselController: Object.assign(VesselController, VesselController),
Settings: Object.assign(Settings, Settings),
}

export default Controllers