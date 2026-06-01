import { useNavigationStore } from './stores/navigationStore';
import { Home } from './components/Home/Home';
import { EquipmentDetail } from './components/EquipmentDetail/EquipmentDetail';
import { Diagnostic } from './components/Diagnostic/Diagnostic';
import { AddEquipment } from './components/AddEquipment/AddEquipment';
import { EditEquipment } from './components/EditEquipment/EditEquipment';

function App() {
  const { currentView } = useNavigationStore();

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home />;
      case 'equipment':
        return <EquipmentDetail />;
      case 'diagnostic':
        return <Diagnostic />;
      case 'add-equipment':
        return <AddEquipment />;
      case 'edit-equipment':
        return <EditEquipment />;
      default:
        return <Home />;
    }
  };

  return <>{renderView()}</>;
}

export default App;
