import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Phone, MapPin, Clock, Fish, Users, Utensils, Calendar, Instagram, ShoppingCart } from 'lucide-react'
import Store from './components/Store.jsx'
import AdminDashboard from './components/AdminDashboard.jsx'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [currentView, setCurrentView] = useState('main') // 'main', 'store', 'admin'

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  if (currentView === 'store') {
    return <Store onBack={() => setCurrentView('main')} />
  }

  if (currentView === 'admin') {
    return <AdminDashboard onBack={() => setCurrentView('main')} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Fish className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Rancho Pesca</h1>
                <p className="text-sm text-gray-600">Senador Salgado Filho, RS</p>
              </div>
            </div>
            
            <nav className="md:flex space-x-6">
              <button 
                onClick={() => scrollToSection('home')}
                className={`text-gray-700 hover:text-blue-600 transition-colors ${activeSection === 'home' ? 'text-blue-600 font-semibold' : ''}`}
              >
                Início
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className={`text-gray-700 hover:text-blue-600 transition-colors ${activeSection === 'about' ? 'text-blue-600 font-semibold' : ''}`}
              >
                Sobre
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className={`text-gray-700 hover:text-blue-600 transition-colors ${activeSection === 'services' ? 'text-blue-600 font-semibold' : ''}`}
              >
                Serviços
              </button>
              <button 
                onClick={() => scrollToSection('instagram')}
                className={`text-gray-700 hover:text-blue-600 transition-colors ${activeSection === 'instagram' ? 'text-blue-600 font-semibold' : ''}`}
              >
                Instagram
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className={`text-gray-700 hover:text-blue-600 transition-colors ${activeSection === 'contact' ? 'text-blue-600 font-semibold' : ''}`}
              >
                Contato
              </button>
            </nav>

            <div className="flex items-center space-x-3">
              <Button 
                onClick={() => setCurrentView('store')}
                className="bg-green-600 hover:bg-green-700"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Loja
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setCurrentView('admin')}
              >
                Admin
              </Button>
            </div>
            
            {/* Botão de contato visível em mobile, se for o caso */}
            <button 
              onClick={() => scrollToSection('contact')}
              className="md:hidden text-gray-700 hover:text-blue-600 transition-colors"
            >
              Contato
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-green-600/80"></div>
        <div className="relative z-10 tex          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Pesque-Pague Rancho Pesca
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Venha pescar, relaxar e se divertir em família no melhor pesque-pague de Senador Salgado Filho, RS
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100"
              onClick={() => scrollToSection('about')}
            >
              Conheça Nosso Local
            </Button>
            <Button 
              size="lg" 
              className="bg-green-600 text-white hover:bg-green-700"
              onClick={() => scrollToSection('contact')}
            >
              Entre em Contato
            </Button>
          </div>
        </div>
      </section>t" className="py-20 bg-white">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Nossa História</h3>
              <p className="text-gray-600 mb-6">
                O Pesque-Pague Rancho Pesca é uma área destinada à pesca, lazer e confraternização 
                para pescadores, famílias e amigos. Localizado em Senador Salgado Filho, RS, 
                oferecemos um ambiente perfeito para quem busca tranquilidade e diversão.
              </p>
              <p className="text-gray-600 mb-6">
                Nosso lago possui uma grande lâmina d'água disponível para os amantes da pesca 
                convencional e esportiva, além de outros lagos utilizados exclusivamente para 
                a criação dos peixes, até atingirem idade e peso ideais.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <Fish className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-800">10+ Espécies</p>
                  <p className="text-sm text-gray-600">de peixes</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="font-semibold text-gray-800">Família</p>
                  <p className="text-sm text-gray-600">Ambiente familiar</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">Imagem do lago principal</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">O que oferecemos</h2>
            <p className="text-xl text-gray-600">Tudo para sua diversão e conforto</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Fish className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle>Pescaria</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Mais de 10 espécies de peixes em nossos lagos bem cuidados</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Utensils className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Restaurante</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Culinária local com pratos à base de peixe preparados carinhosamente</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>Infraestrutura</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Quiosques com churrasqueiras, quadra de futebol e muito mais</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Calendar className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <CardTitle>Eventos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Galpão Crioulo com deck sobre a água para até 250 pessoas</p>
              </CardContent>
            </Card>
          </div>

          {/* Informações importantes */}
          <div className="mt-16 bg-white rounded-lg p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Informações Importantes</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <Clock className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-800 mb-2">Horários</h4>
                <p className="text-gray-600">Terça à Domingo<br />07:30h às 15:30h</p>
              </div>
              <div className="text-center">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  Entrada: R$ 30,00
                </Badge>
                <p className="text-sm text-gray-600 mt-2">por pessoa</p>
              </div>
              <div className="text-center">
                <MapPin className="h-8 w-8 text-green-600 mx-auto mb-3" />
                <h4 className="font-semibold text-gray-800 mb-2">Estacionamento</h4>
                <p className="text-gray-600">Gratuito</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section id="instagram" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Siga-nos no Instagram</h2>
            <p className="text-xl text-gray-600 mb-8">Acompanhe nossas novidades e veja as melhores pescarias</p>
            
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              onClick={() => window.open('https://www.instagram.com/rancho.pesca_/', '_blank')}
            >
              <Instagram className="h-5 w-5 mr-2" />
              @rancho.pesca_
            </Button>
          </div>

          {/* Instagram Feed Placeholder */}
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="bg-gray-200 aspect-square rounded-lg flex items-center justify-center">
                <Instagram className="h-12 w-12 text-gray-400" />
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-600">
              Feed do Instagram será integrado aqui para mostrar as últimas postagens
            </p>
          </div>
        </div>
      </section>

      {/* Loja Section */}
      <section id="loja" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Nossa Loja</h2>
            <p className="text-xl text-gray-600 mb-8">
              Produtos frescos e equipamentos para sua pescaria
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-green-600 hover:bg-green-700"
                onClick={() => setCurrentView('store')}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Acessar Loja
              </Button>
              <Button size="lg" variant="outline">
                Ver Produtos
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>Peixes Frescos</CardTitle>
                <CardDescription>Direto do nosso criadouro</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Peixes frescos para levar para casa</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>Equipamentos</CardTitle>
                <CardDescription>Tudo para sua pescaria</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Varas, iscas, anzóis e muito mais</p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle>Alimentação</CardTitle>
                <CardDescription>Pratos especiais</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Pratos preparados com nossos peixes</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Entre em Contato</h2>
            <p className="text-xl text-gray-600">Estamos prontos para receber você e sua família</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Informações de Contato</h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-semibold">Telefone</p>
                    <p className="text-gray-600">(55) 9999-9999</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-semibold">Endereço</p>
                    <p className="text-gray-600">Senador Salgado Filho, RS</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-purple-600" />
                  <div>
                    <p className="font-semibold">Horário de Funcionamento</p>
                    <p className="text-gray-600">Terça à Domingo: 07:30h às 15:30h</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Instagram className="h-5 w-5 text-pink-600" />
                  <div>
                    <p className="font-semibold">Instagram</p>
                    <a 
                      href="https://www.instagram.com/rancho.pesca_/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      @rancho.pesca_
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">Mapa do local será inserido aqui</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Fish className="h-8 w-8 text-blue-400" />
                <h3 className="text-xl font-bold">Rancho Pesca</h3>
              </div>
              <p className="text-gray-400">
                O melhor pesque-pague de Senador Salgado Filho, RS. 
                Venha relaxar e pescar em família.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-white transition-colors">Início</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">Sobre</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors">Serviços</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">Contato</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Redes Sociais</h4>
              <div className="flex space-x-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.open('https://www.instagram.com/rancho.pesca_/', '_blank')}
                  className="border-gray-600 text-gray-400 hover:text-white hover:border-white"
                >
                  <Instagram className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Pesque-Pague Rancho Pesca. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

