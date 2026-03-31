// UIKit - Component Showcase Page
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import Alert from '../components/Alert';

export default function UIKit() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 p-8 space-y-12 transition-colors">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          UI Kit
        </h1>
      </div>

      {/*--- BUTTONS ---*/}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2 dark:text-gray-200 dark:border-gray-800">Buttons</h2>
        
        {/* Varyant 1: Primary vb. */}
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
        
        {/* Varyant 2: Boyutlar */}
        <div className="flex flex-wrap items-end gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
        
        {/* Disabled Durumu */}
        <div className="flex flex-wrap gap-3">
          <Button variant="primary" disabled>Disabled</Button>
        </div>
      </section>

      {/*--- INPUTS ---*/}
      <section className="space-y-4 max-w-md">
        <h2 className="text-2xl font-semibold border-b pb-2 dark:text-gray-200 dark:border-gray-800">Inputs</h2>
        
        {/* Varyant 3: Normal */}
        <Input id="ui-name" label="Normal Input" placeholder="Bir şey yazın..." />
        
        {/* Varyant 4: Hatali */}
        <Input id="ui-err" label="Hatali Input" error="Bu alan zorunludur" />
        
        {/* Varyant 5: Help text */}
        <Input id="ui-help" label="Help Text" type="email" helpText="E-posta adresinizi girin" />
        
        {/* Varyant 6: Disabled */}
        <Input id="ui-dis" label="Disabled" disabled value="Düzenlenemez" />
      </section>

      {/*--- CARDS ---*/}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2 dark:text-gray-200 dark:border-gray-800">Cards</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Varyant 7: Elevated */}
          <Card variant="elevated" title="Elevated Card" image="https://placehold.co/600x400/1a1a2e/e94560?text=Elevated&font=Inter" imageAlt="Elevated card image">
            Gölge ile yükseltilmiş kart. Formlar ve belirgin veri kutuları için iyi.
          </Card>
          
          {/* Varyant 8: Outlined */}
          <Card variant="outlined" title="Outlined Card">
            Çerçeveli kart. Yan yana pek çok bilgi listeleniyorsa göz yormaması için önerilir.
          </Card>
          
          {/* Varyant 9: Filled */}
          <Card variant="filled" title="Filled Card">
            Dolgulu arka plan kartı. Dikkat dağıtmadan bilgi sergiler.
          </Card>
        </div>
      </section>

      {/*--- ALERTS ---*/}
      <section className="space-y-4 max-w-xl">
        <h2 className="text-2xl font-semibold border-b pb-2 dark:text-gray-200 dark:border-gray-800">Alerts</h2>
        
        <Alert variant="info" title="Bilgi">
          Bilgilendirme mesajı. Kullanıcıya sıradan bir bilgi verilir.
        </Alert>
        <Alert variant="success" title="Basarılı">
          İşlem tamamlandı.
        </Alert>
        <Alert variant="warning" title="Uyarı">
          Dikkat edilmesi gereken durum (ör. Oturum sonlanıyor).
        </Alert>
        <Alert variant="error" title="Hata" dismissible onDismiss={() => alert('Kapatildi')}>
          Bir hata oluştu. Lütfen tekrar deneyin.
        </Alert>
      </section>
    </div>
  );
}
