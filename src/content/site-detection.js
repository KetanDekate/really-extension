(() => {
  const RETAILERS = [
    ['amazon.in','IN','INR'],['flipkart.com','IN','INR'],['myntra.com','IN','INR'],['meesho.com','IN','INR'],['ajio.com','IN','INR'],['nykaa.com','IN','INR'],['snapdeal.com','IN','INR'],['tatacliq.com','IN','INR'],['firstcry.com','IN','INR'],['bigbasket.com','IN','INR'],['jiomart.com','IN','INR'],['reliancedigital.in','IN','INR'],['croma.com','IN','INR'],['shopsy.in','IN','INR'],['pepperfry.com','IN','INR'],['urbanic.com','IN','INR'],['decathlon.in','IN','INR'],
    ['amazon.com','US','USD'],['walmart.com','US','USD'],['target.com','US','USD'],['bestbuy.com','US','USD'],['ebay.com','US','USD'],['homedepot.com','US','USD'],['lowes.com','US','USD'],['costco.com','US','USD'],['macys.com','US','USD'],['nordstrom.com','US','USD'],['wayfair.com','US','USD'],['newegg.com','US','USD'],['etsy.com','US','USD'],
    ['amazon.co.uk','GB','GBP'],['very.co.uk','GB','GBP'],['next.co.uk','GB','GBP'],['boohoo.com','GB','GBP'],['zalando.co.uk','GB','GBP'],['currys.co.uk','GB','GBP'],['diy.com','GB','GBP'],['johnlewis.com','GB','GBP'],['argos.co.uk','GB','GBP'],['asos.com','GB','GBP'],
    ['amazon.de','DE','EUR'],['kleinanzeigen.de','DE','EUR'],['kaufland.de','DE','EUR'],['aboutyou.de','DE','EUR'],['mediamarkt.de','DE','EUR'],['saturn.de','DE','EUR'],['notebooksbilliger.de','DE','EUR'],['thomann.de','DE','EUR'],
    ['amazon.fr','FR','EUR'],['leboncoin.fr','FR','EUR'],['veepee.fr','FR','EUR'],['laredoute.fr','FR','EUR'],['manomano.fr','FR','EUR'],['carrefour.fr','FR','EUR'],['leroymerlin.fr','FR','EUR'],['fr.shopping.rakuten.com','FR','EUR'],['vinted.fr','FR','EUR'],['ebay.fr','FR','EUR'],
    ['amazon.it','IT','EUR'],['ebay.it','IT','EUR'],['subito.it','IT','EUR'],['zalando.it','IT','EUR'],['yoox.com','IT','EUR'],['ibs.it','IT','EUR'],['unieuro.it','IT','EUR'],['mediaworld.it','IT','EUR'],['eprice.it','IT','EUR'],
    ['amazon.es','ES','EUR'],['elcorteingles.es','ES','EUR'],['pccomponentes.com','ES','EUR'],['wallapop.com','ES','EUR'],['chollometro.com','ES','EUR'],['zara.com','ES','EUR'],['leroymerlin.es','ES','EUR'],['carrefour.es','ES','EUR'],
    ['amazon.nl','NL','EUR'],['marktplaats.nl','NL','EUR'],['wehkamp.nl','NL','EUR'],['vidaxl.nl','NL','EUR'],['mediamarkt.nl','NL','EUR'],
    ['ceneo.pl','PL','PLN'],['otomoto.pl','PL','PLN'],['empik.com','PL','PLN'],['morele.net','PL','PLN'],['erli.pl','PL','PLN'],['mediaexpert.pl','PL','PLN'],['euro.com.pl','PL','PLN'],['x-kom.pl','PL','PLN'],['modivo.pl','PL','PLN'],
    ['shein.com','GLOBAL','USD'],['temu.com','GLOBAL','USD'],['aliexpress.com','GLOBAL','USD']
  ];
  const host = location.hostname.toLowerCase().replace(/^www\./,'');
  const match = RETAILERS.find(([domain]) => host === domain || host.endsWith('.' + domain));
  const COUNTRY_FROM_TLD = { in:'IN', uk:'GB', de:'DE', fr:'FR', it:'IT', es:'ES', nl:'NL', pl:'PL' };
  const CURRENCY = { IN:'INR', US:'USD', GB:'GBP', DE:'EUR', FR:'EUR', IT:'EUR', ES:'EUR', NL:'EUR', PL:'PLN' };
  const parseNumber = value => { if (!value) return null; const s=String(value).replace(/[^0-9.,-]/g,'').trim(); if(!s)return null; const lastComma=s.lastIndexOf(','),lastDot=s.lastIndexOf('.'); let n=s; if(lastComma>lastDot){n=s.replace(/\./g,'').replace(',','.')}else{n=s.replace(/,/g,'')} const x=Number(n); return Number.isFinite(x)?x:null; };
  const meta = name => document.querySelector(`meta[name="${name}"],meta[property="${name}"]`)?.content?.trim() || null;
  const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(s=>{try{const x=JSON.parse(s.textContent);return Array.isArray(x)?x:[x]}catch{return[]}});
  const productLd = ld.find(x=>x && (x['@type']==='Product'||(Array.isArray(x['@type'])&&x['@type'].includes('Product'))));
  const offer = productLd?.offers && (Array.isArray(productLd.offers)?productLd.offers[0]:productLd.offers);
  const productName = productLd?.name || meta('og:title') || document.querySelector('h1')?.textContent?.trim() || document.title;
  const brand = typeof productLd?.brand === 'string' ? productLd.brand : productLd?.brand?.name || null;
  const price = parseNumber(offer?.price || meta('product:price:amount'));
  const pageCurrency = offer?.priceCurrency || meta('product:price:currency');
  const country_code = match?.[1] || COUNTRY_FROM_TLD[host.split('.').pop()] || null;
  const currency = pageCurrency || match?.[2] || CURRENCY[country_code] || null;
  const product_identifier = productLd?.sku || productLd?.mpn || productLd?.gtin || null;
  const product = { site: host, country_code, currency, product_name: productName, brand, price, product_identifier, product_url: location.href, detected_at: new Date().toISOString() };
  window.Really = { ...(window.Really||{}), retailer: match ? { domain:match[0], country_code:match[1], currency:match[2] } : null, product, getProduct:()=>product };
  window.dispatchEvent(new CustomEvent('really:product-detected',{detail:product}));
})();
