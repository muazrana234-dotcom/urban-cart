import { useEffect, useMemo, useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'The Everyday Blazer', category: 'Women', type: 'Outerwear', price: 12800, oldPrice: 16000, image: 'photo-1591047139829-d91aecb6caea', tone: 'Sand', badge: 'BESTSELLER' },
  { id: 2, name: 'Relaxed Linen Shirt', category: 'Men', type: 'Shirts', price: 6400, image: 'photo-1598033129183-c4f50c736f10', tone: 'Ivory', badge: 'NEW' },
  { id: 3, name: 'Form Leather Tote', category: 'Accessories', type: 'Bags', price: 8900, image: 'photo-1548036328-c9fa89d128fa', tone: 'Cognac', badge: '' },
  { id: 4, name: 'Studio Straight Jean', category: 'Women', type: 'Denim', price: 7200, image: 'photo-1541099649105-f69ad21f3246', tone: 'Mid blue', badge: '' },
  { id: 5, name: 'Essential Knit Polo', category: 'Men', type: 'Knitwear', price: 5800, image: 'photo-1620799140408-edc6dcb6d633', tone: 'Oatmeal', badge: 'NEW' },
  { id: 6, name: 'Sculpted Gold Hoops', category: 'Accessories', type: 'Jewellery', price: 3900, image: 'photo-1535632066927-ab7c9ab60908', tone: 'Gold', badge: '' },
  { id: 7, name: 'Soft Structure Coat', category: 'Women', type: 'Outerwear', price: 18900, image: 'photo-1548624149-f2d5f8b7a0a7', tone: 'Stone', badge: 'LIMITED' },
  { id: 8, name: 'Weekend Cotton Tee', category: 'Men', type: 'Essentials', price: 3200, image: 'photo-1521572163474-6864f9cf17ab', tone: 'White', badge: '' },
]

const money = (value) => `Rs. ${Number(value).toLocaleString('en-PK')}`
const imageUrl = (id, width = 720) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    search: <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></>,
    bag: <><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    arrow: <><path d="M4 12h15M13 5l7 7-7 7"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    minus: <path d="M5 12h14"/>,
    heart: <path d="M20.8 8.8c0 5.3-8.8 10.2-8.8 10.2S3.2 14.1 3.2 8.8A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.7Z"/>,
    check: <path d="m5 12 4 4L19 6"/>,
  }
  return <svg {...common}>{paths[name]}</svg>
}

function App() {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('urban-cart-items')) || [] } catch { return [] }
  })
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [maxPrice, setMaxPrice] = useState(20000)
  const [filterOpen, setFilterOpen] = useState(false)
  const [panel, setPanel] = useState('')
  const [selected, setSelected] = useState(null)
  const [notice, setNotice] = useState('')
  const [checkoutDone, setCheckoutDone] = useState(false)

  useEffect(() => { localStorage.setItem('urban-cart-items', JSON.stringify(cart)) }, [cart])
  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => setNotice(''), 2600)
    return () => clearTimeout(timer)
  }, [notice])

  const filteredProducts = useMemo(() => products.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory
    const matchesQuery = `${item.name} ${item.category} ${item.type}`.toLowerCase().includes(query.toLowerCase())
    return matchesCategory && matchesQuery && item.price <= maxPrice
  }), [activeCategory, maxPrice, query])
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  function addToCart(product) {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id)
      return existing ? items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...items, { ...product, quantity: 1 }]
    })
    setNotice(`${product.name} added to your bag`)
  }
  function updateQuantity(id, amount) {
    setCart((items) => items.map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0))
  }
  function closePanels() { setPanel(''); setSelected(null); setCheckoutDone(false) }

  const productCard = (product) => <article className="product-card" key={product.id}>
    <button className="product-image-wrap" onClick={() => setSelected(product)} aria-label={`View ${product.name}`}>
      <img src={imageUrl(product.image)} alt={`${product.name} in ${product.tone}`} loading="lazy" />
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <span className="quick-view">Quick view <Icon name="arrow" size={15}/></span>
    </button>
    <div className="product-meta"><div><p className="product-type">{product.type} · {product.tone}</p><button className="product-name" onClick={() => setSelected(product)}>{product.name}</button></div><button className="heart-button" aria-label={`Save ${product.name}`} onClick={() => setNotice('Saved to your wishlist')}><Icon name="heart" size={19}/></button></div>
    <div className="price-row"><span>{money(product.price)}</span>{product.oldPrice && <del>{money(product.oldPrice)}</del>}<button className="add-small" onClick={() => addToCart(product)}>Add to bag <span>+</span></button></div>
  </article>

  return <>
    <div className="announcement"><span>Complimentary delivery on orders over Rs. 15,000</span><a href="#new-arrivals">Discover the edit <span>→</span></a></div>
    <header className="site-header">
      <button className="mobile-menu icon-button" onClick={() => setPanel('menu')} aria-label="Open navigation"><Icon name="menu"/></button>
      <a href="#home" className="wordmark">URBAN<span>CART</span><i>.</i></a>
      <nav className="desktop-nav"><a href="#shop">Shop all</a><a href="#shop" onClick={() => setActiveCategory('Women')}>Women</a><a href="#shop" onClick={() => setActiveCategory('Men')}>Men</a><a href="#shop" onClick={() => setActiveCategory('Accessories')}>Accessories</a><a href="#story">Our story</a></nav>
      <div className="header-actions"><button className="icon-button search-toggle" aria-label="Search products" onClick={() => setSearchOpen(!searchOpen)}><Icon name="search"/></button><button className="cart-trigger" onClick={() => setPanel('cart')}><span className="cart-label">Bag</span><span className="cart-icon"><Icon name="bag" size={20}/><b>{cartCount}</b></span></button></div>
    </header>
    {searchOpen && <div className="search-bar"><Icon name="search" size={19}/><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pieces, categories..."/><button onClick={() => { setSearchOpen(false); setQuery('') }}><Icon name="close" size={18}/></button></div>}

    <main id="home">
      <section className="hero container">
        <div className="hero-copy"><p className="eyebrow"><span></span> THE URBAN CART EDIT · LAHORE</p><h1>Good style.<br/><em>Every day.</em></h1><h2 className="hero-subtitle">Made for the way you move.</h2><p className="hero-description">Easy, considered pieces with a point of view.<br className="desktop-break"/> Discover a wardrobe built to live in.</p><div className="hero-actions"><a className="button button-dark" href="#shop">Explore the collection <Icon name="arrow" size={17}/></a><a className="button hero-secondary" href="#story">Our approach <Icon name="arrow" size={16}/></a></div><div className="hero-note"><span>01</span><span className="note-line"></span><span>THE NEW SEASON EDIT</span></div></div>
        <div className="hero-visual"><img src={imageUrl('photo-1483985988355-763728e1935b', 2000)} alt="Friends exploring the Urban Cart fashion collection"/><div className="hero-image-tag"><span>FORM / FUNCTION / FEELING</span><span>LAHORE, PK</span></div><div className="hero-side-note">AN EVERYDAY STUDY · NO. 01</div><span className="hero-stamp">UC<br/>/01</span></div>
        <div className="hero-index">01 / NEW SEASON</div>
      </section>

      <section className="category-section container" id="shop"><div className="section-heading"><div><p className="eyebrow">FIND YOUR POINT OF VIEW</p><h2>Shop by category</h2></div><a href="#products" className="text-link">View everything <Icon name="arrow" size={16}/></a></div><div className="category-grid">
        {[['Women', 'photo-1483985988355-763728e1935b', '01'], ['Men', 'photo-1515886657613-9f3515b0c78f', '02'], ['Accessories', 'photo-1529139574466-a303027c1d8b', '03']].map(([name, image, number]) => <button key={name} className={`category-card category-${name.toLowerCase()}`} onClick={() => { setActiveCategory(name); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }) }}><img src={imageUrl(image, 900)} alt={`${name} fashion collection`} loading="lazy"/><span className="category-number">{number} / COLLECTION</span><span className="category-bottom"><strong>{name}</strong><span className="category-arrow"><Icon name="arrow" size={18}/></span></span></button>)}
      </div></section>

      <section className="featured-section" id="products"><div className="container"><div className="section-heading products-heading"><div><p className="eyebrow">MADE TO BE WORN, AGAIN & AGAIN</p><h2>{activeCategory === 'All' ? 'The considered edit' : `${activeCategory} edit`}</h2></div><div className="product-controls"><div className="category-tabs">{['All', 'Women', 'Men', 'Accessories'].map((category) => <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)}>{category}</button>)}</div><div className="filter-wrap"><button className={`filter-button ${filterOpen ? 'active' : ''}`} onClick={() => setFilterOpen(!filterOpen)}>Filter <span>⌄</span></button>{filterOpen && <div className="filter-popover"><div className="filter-title"><span>Price range</span><button onClick={() => setMaxPrice(20000)}>Reset</button></div><input aria-label="Maximum price" type="range" min="3000" max="20000" step="500" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))}/><div className="filter-price"><span>Rs. 3,000</span><span>Up to {money(maxPrice)}</span></div></div>}</div></div></div>
        {filteredProducts.length ? <div className="product-grid">{filteredProducts.slice(0, 4).map(productCard)}</div> : <div className="empty-results"><p>No pieces found for this search.</p><button onClick={() => { setQuery(''); setActiveCategory('All'); setMaxPrice(20000) }}>Clear filters</button></div>}
        <div className="center-action"><a href="#new-arrivals" className="button button-outline">Discover more <Icon name="arrow" size={16}/></a></div>
      </div></section>

      <section className="story-banner" id="story"><img src={imageUrl('photo-1529139574466-a303027c1d8b', 1800)} alt="A quiet moment from the Urban Cart seasonal campaign" loading="lazy"/><div className="story-overlay"></div><div className="story-content"><p className="eyebrow">A LITTLE MORE INTENTION</p><h2>Less, but<br/><em>so much better.</em></h2><p>Good clothes should feel like you.<br/>That is where we begin.</p><a href="#new-arrivals" className="button button-light">Our way of dressing <Icon name="arrow" size={17}/></a></div><span className="story-caption">URBAN CART — EST. 2024</span></section>

      <section className="new-section container" id="new-arrivals"><div className="section-heading"><div><p className="eyebrow">JUST LANDED</p><h2>New arrivals</h2></div><a href="#shop" className="text-link" onClick={() => setActiveCategory('All')}>Shop the latest <Icon name="arrow" size={16}/></a></div><div className="new-layout"><div className="new-feature"><img src={imageUrl('photo-1483985988355-763728e1935b', 1100)} alt="New season outfits styled together" loading="lazy"/><div className="new-feature-copy"><span>THE NEW UNIFORM</span><h3>Pieces in<br/>good company.</h3><a href="#shop">Explore the story <Icon name="arrow" size={15}/></a></div></div><div className="new-products">{products.slice(4, 6).map(productCard)}</div></div></section>

      <section className="newsletter"><div className="newsletter-inner"><div><p className="eyebrow">LETTERS FROM URBAN</p><h2>A considered inbox.</h2><p>New arrivals, thoughtful notes, and 10% off your first order.</p></div><form onSubmit={(event) => { event.preventDefault(); setNotice('You’re on the list. Welcome to Urban Cart.'); event.currentTarget.reset() }}><label htmlFor="newsletter-email">YOUR EMAIL ADDRESS</label><div className="newsletter-input"><input id="newsletter-email" type="email" placeholder="you@example.com" required/><button aria-label="Subscribe"><Icon name="arrow"/></button></div><small>By subscribing, you agree to receive updates from Urban Cart.</small></form></div></section>
    </main>

    <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><a href="#home" className="wordmark">URBAN<span>CART</span><i>.</i></a><p>Thoughtful pieces.<br/>For wherever life takes you.</p><div className="social-links"><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest ↗</a></div></div><div className="footer-col"><span>EXPLORE</span><a href="#shop">Shop all</a><a href="#shop" onClick={() => setActiveCategory('Women')}>Women</a><a href="#shop" onClick={() => setActiveCategory('Men')}>Men</a><a href="#new-arrivals">New arrivals</a></div><div className="footer-col"><span>HERE TO HELP</span><a href="mailto:hello@urbancart.pk">hello@urbancart.pk</a><a href="tel:+923001234567">+92 300 123 4567</a><a href="#footer-bottom">Shipping & returns</a><a href="#footer-bottom">FAQs</a></div><div className="footer-col footer-location"><span>FIND US</span><p>Lahore, Pakistan<br/>Monday – Saturday<br/>10:00 am – 6:00 pm</p></div></div><div className="footer-bottom" id="footer-bottom"><span>© 2025 URBAN CART. MADE WITH INTENTION.</span><span>PKR <i>·</i> PAKISTAN</span><a href="#home">BACK TO TOP ↑</a></div></footer>

    {notice && <div className="toast"><span className="toast-check"><Icon name="check" size={15}/></span>{notice}<button onClick={() => setPanel('cart')}>View bag</button></div>}
    {(panel || selected) && <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) closePanels() }}>
      {selected ? <div className="detail-modal"><button className="close-button" onClick={closePanels} aria-label="Close"><Icon name="close"/></button><div className="detail-image"><img src={imageUrl(selected.image, 900)} alt={selected.name}/></div><div className="detail-info"><p className="eyebrow">{selected.category} / {selected.type}</p><h2>{selected.name}</h2><p className="detail-tone">Colour: {selected.tone}</p><p className="detail-price">{money(selected.price)}</p><p className="detail-description">A considered essential, made for everyday wear. Thoughtfully selected fabric with a relaxed, easy-to-style finish.</p><div className="detail-size"><span>SELECT SIZE</span><div>{['XS', 'S', 'M', 'L', 'XL'].map((size) => <button key={size} onClick={(event) => { document.querySelectorAll('.detail-size button').forEach((item) => item.classList.remove('chosen')); event.currentTarget.classList.add('chosen') }}>{size}</button>)}</div></div><button className="button button-dark detail-add" onClick={() => { addToCart(selected); closePanels() }}>Add to bag — {money(selected.price)} <Icon name="arrow" size={17}/></button><p className="detail-delivery">Complimentary delivery over Rs. 15,000</p></div></div> : <aside className={`side-panel ${panel === 'menu' ? 'menu-panel' : ''}`}><div className="panel-heading"><div><p className="eyebrow">{panel === 'cart' ? 'YOUR SELECTION' : 'EXPLORE'}</p><h2>{panel === 'cart' ? checkoutDone ? 'Thank you.' : `Your bag (${cartCount})` : 'The collection'}</h2></div><button className="close-button" onClick={closePanels} aria-label="Close"><Icon name="close"/></button></div>
        {panel === 'menu' ? <nav className="mobile-nav-list"><a href="#shop" onClick={closePanels}>Shop all <Icon name="arrow"/></a>{['Women', 'Men', 'Accessories'].map((category) => <a key={category} href="#shop" onClick={() => { setActiveCategory(category); closePanels() }}>{category}<Icon name="arrow"/></a>)}<a href="#story" onClick={closePanels}>Our story <Icon name="arrow"/></a></nav> : checkoutDone ? <div className="confirmation"><span><Icon name="check" size={25}/></span><h3>Thank you for exploring Urban Cart.</h3><p>This was a demo checkout. No payment was collected and no order was placed.</p><button className="button button-dark" onClick={closePanels}>Continue browsing <Icon name="arrow" size={16}/></button></div> : panel === 'checkout' ? <Checkout subtotal={subtotal} onComplete={() => { setCheckoutDone(true); setCart([]) }} onBack={() => setPanel('cart')}/> : cart.length ? <><div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}><img src={imageUrl(item.image, 220)} alt={item.name}/><div className="cart-item-info"><p className="product-type">{item.category} · {item.tone}</p><h3>{item.name}</h3><span>{money(item.price)}</span><div className="quantity-control"><button onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity"><Icon name="minus" size={14}/></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity"><Icon name="plus" size={14}/></button></div></div><button className="remove-item" onClick={() => setCart((items) => items.filter((product) => product.id !== item.id))}>Remove</button></div>)}</div><div className="cart-summary"><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><p>Delivery calculated at checkout. Free delivery over Rs. 15,000.</p><button className="button button-dark checkout-button" onClick={() => setPanel('checkout')}>Continue to checkout <Icon name="arrow" size={17}/></button><button className="continue-shopping" onClick={closePanels}>Continue shopping</button></div></> : <div className="cart-empty"><span><Icon name="bag" size={27}/></span><h3>Your bag is taking a breather.</h3><p>Find something that feels like you.</p><button className="button button-dark" onClick={closePanels}>Explore the collection <Icon name="arrow" size={16}/></button></div>}
      </aside>}
    </div>}
  </>
}

function Checkout({ subtotal, onComplete, onBack }) {
  const [errors, setErrors] = useState('')
  return <form className="checkout-form" onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); if (!data.get('name') || !data.get('email') || !data.get('phone') || !data.get('address') || !data.get('city')) { setErrors('Please complete all required fields.'); return } setErrors(''); onComplete() }}><p className="checkout-note">Demo checkout · no payment will be collected</p><label>FULL NAME<input name="name" autoComplete="name" required placeholder="Your name"/></label><label>EMAIL ADDRESS<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label><label>PHONE NUMBER<input name="phone" type="tel" autoComplete="tel" required placeholder="+92 3xx xxxxxxx"/></label><label>DELIVERY ADDRESS<input name="address" autoComplete="street-address" required placeholder="House, street and area"/></label><label>CITY<input name="city" autoComplete="address-level2" required placeholder="Lahore"/></label>{errors && <p className="form-error">{errors}</p>}<div className="checkout-total"><span>Demo total</span><strong>{money(subtotal)}</strong></div><button className="button button-dark checkout-button">Place demo order <Icon name="arrow" size={17}/></button><button className="continue-shopping" type="button" onClick={onBack}>Back to bag</button></form>
}

export default App



