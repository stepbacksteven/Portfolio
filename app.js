(()=>{"use strict";
const $=id=>document.getElementById(id), money=n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n), pct=n=>(n>=0?"+":"")+n.toFixed(2)+"%", clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const seed=[
{"ticker":"AAPL","name":"Apple","sector":"Technology","price":352.27,"cap":5120,"vol":0.00030,"beta":0.82,"sectorBeta":0.34,"trend":0.0002,"logoSlug":"apple","domain":"apple.com","desc":"Consumer technology and services."},
{"ticker":"MSFT","name":"Microsoft","sector":"Technology","price":457.89,"cap":3400,"vol":0.00028,"beta":0.82,"sectorBeta":0.34,"trend":0.00015,"logoSlug":"microsoft","domain":"microsoft.com","desc":"Software, cloud computing, and enterprise services."},
{"ticker":"NVDA","name":"Nvidia","sector":"Semiconductors","price":132.91,"cap":3210,"vol":0.00038,"beta":1.48,"sectorBeta":0.62,"trend":0.00025,"logoSlug":"nvidia","domain":"nvidia.com","desc":"Semiconductor design and accelerated computing."},
{"ticker":"TSLA","name":"Tesla","sector":"Consumer Discretionary","price":349.02,"cap":1380,"vol":0.00052,"beta":1.75,"sectorBeta":0.5,"trend":0,"logoSlug":"tesla","domain":"tesla.com","desc":"Electric vehicles, energy storage, and software."},
{"ticker":"WMT","name":"Walmart","sector":"Consumer Staples","price":126.22,"cap":999.47,"vol":0.00018,"beta":0.62,"sectorBeta":0.24,"trend":0.00008,"logoSlug":"walmart","domain":"walmart.com","desc":"Global retail and grocery operations."},
{"ticker":"AMD","name":"Advanced Micro Devices","sector":"Semiconductors","price":437.85,"cap":724.67,"vol":0.00042,"beta":1.58,"sectorBeta":0.62,"trend":0.00012,"logoSlug":"amd","domain":"amd.com","desc":"Processors and graphics chips."},
{"ticker":"NVR","name":"NVR","sector":"Consumer Discretionary","price":5565.15,"cap":14.724,"vol":0.00036,"beta":0.93,"sectorBeta":0.38,"trend":0.00004,"logoSlug":"nvr","domain":"nvrinc.com","desc":"Homebuilding and mortgage banking."},
{"ticker":"AZO","name":"AutoZone","sector":"Consumer Discretionary","price":3075.02,"cap":49.48,"vol":0.00035,"beta":0.78,"sectorBeta":0.32,"trend":0.00004,"logoSlug":"autozone","domain":"autozone.com","desc":"Automotive replacement parts and accessories."},
{"ticker":"SEB","name":"Seaboard Corporation","sector":"Industrials","price":3441.83,"cap":3.297,"vol":0.00040,"beta":0.27,"sectorBeta":0.3,"trend":0.00002,"logoSlug":"seaboard","domain":"seaboardcorp.com","desc":"Agriculture, food, energy, and transportation."},
{"ticker":"COST","name":"Costco Wholesale","sector":"Consumer Staples","price":1081.25,"cap":479.13,"vol":0.00030,"beta":0.82,"sectorBeta":0.24,"trend":0.00005,"logoSlug":"costco","domain":"costco.com","desc":"Membership warehouses and retail."},
{"ticker":"WTM","name":"White Mountains Insurance Group","sector":"Financials","price":2090.50,"cap":4.99,"vol":0.00042,"beta":0.65,"sectorBeta":0.34,"trend":0.00002,"logoSlug":"whitemountains","domain":"whitemountains.com","desc":"Insurance and financial services."},
{"ticker":"FCNCA","name":"First Citizens BancShares","sector":"Financials","price":2019.26,"cap":22.337,"vol":0.00038,"beta":0.78,"sectorBeta":0.36,"trend":0.00003,"logoSlug":"firstcitizens","domain":"firstcitizens.com","desc":"Banking and financial services."},
{"ticker":"MKL","name":"Markel Group","sector":"Financials","price":1901.47,"cap":23.254,"vol":0.00038,"beta":0.72,"sectorBeta":0.34,"trend":0.00002,"logoSlug":"markel","domain":"markel.com","desc":"Insurance, investments, and specialty businesses."},
{"ticker":"MTD","name":"Mettler-Toledo","sector":"Healthcare Equipment","price":1712.70,"cap":34.066,"vol":0.00038,"beta":0.82,"sectorBeta":0.3,"trend":0.00002,"logoSlug":"mettler-toledo","domain":"mt.com","desc":"Precision instruments and laboratory equipment."},
{"ticker":"GWW","name":"W.W. Grainger","sector":"Industrials","price":1462.24,"cap":68.454,"vol":0.00040,"beta":0.86,"sectorBeta":0.32,"trend":0.00003,"logoSlug":"grainger","domain":"grainger.com","desc":"Industrial supplies and maintenance products."},
{"ticker":"GOOGL","name":"Alphabet","sector":"Communication Services","price":282.54,"cap":3470,"vol":0.00032,"beta":1.02,"sectorBeta":0.45,"trend":0.0001,"logoSlug":"google","domain":"abc.xyz","hidden":true,"desc":"Search, advertising, cloud, and digital services."},
{"ticker":"AMZN","name":"Amazon","sector":"Consumer Discretionary","price":257.55,"cap":2780,"vol":0.00032,"beta":1.12,"sectorBeta":0.38,"trend":0.0002,"logoSlug":"amazon","domain":"amazon.com","hidden":true,"desc":"E-commerce, cloud services, and logistics."},
{"ticker":"META","name":"Meta Platforms","sector":"Communication Services","price":651.17,"cap":1660,"vol":0.00034,"beta":1.22,"sectorBeta":0.45,"trend":0.00015,"logoSlug":"meta","domain":"meta.com","hidden":true,"desc":"Social platforms, digital advertising, and technology."},
{"ticker":"JPM","name":"JPMorgan Chase","sector":"Financials","price":312.69,"cap":830.38,"vol":0.00030,"beta":0.9,"sectorBeta":0.36,"trend":0.00008,"logoSlug":"jpmorganchase","domain":"jpmorganchase.com","hidden":true,"desc":"Banking, lending, and financial services."},
{"ticker":"V","name":"Visa","sector":"Financials","price":439.72,"cap":820.43,"vol":0.00028,"beta":0.78,"sectorBeta":0.36,"trend":0.00006,"logoSlug":"visa","domain":"visa.com","hidden":true,"desc":"Global electronic payment network."},
{"ticker":"XOM","name":"ExxonMobil","sector":"Energy","price":163.31,"cap":666.18,"vol":0.00021,"beta":0.88,"sectorBeta":0.4,"trend":0.00004,"logoSlug":"exxonmobil","domain":"corporate.exxonmobil.com","hidden":true,"desc":"Oil, natural gas, and energy products."},
{"ticker":"KO","name":"Coca-Cola","sector":"Consumer Staples","price":96.08,"cap":413.33,"vol":0.00016,"beta":0.55,"sectorBeta":0.24,"trend":0.00004,"logoSlug":"coca-cola","domain":"coca-cola.com","hidden":true,"desc":"Beverages and consumer brands."},
{"ticker":"PLTR","name":"Palantir","sector":"Technology","price":188.41,"cap":453.97,"vol":0.00052,"beta":1.62,"sectorBeta":0.34,"trend":0.0001,"logoSlug":"palantir","domain":"palantir.com","hidden":true,"desc":"Data analytics and enterprise software."}
];
const lessons=[{"title":"1. Understand price charts and timeframes","visual":"charts","text":"A price chart turns a sequence of prices into a picture. The horizontal axis shows time, moving from earlier on the left to later on the right. The vertical axis shows price. A point higher on the chart represents a higher price. Read both axes before deciding what a chart is showing. Also check the selected timeframe. A one-second interval describes a very short period. A one-minute candle combines activity from one minute. A daily candle summarizes one trading day. The same stock can look active on a short chart but calm on a daily chart.\n\nA line chart connects the closing price from each interval. It is useful for seeing the overall direction, but it hides the prices reached between each close. A candlestick chart shows four values for each interval: open, high, low, and close. It gives more detail about how price moved during that period. Use a wider timeframe to understand the larger structure, then zoom in to study a specific move. A chart describes what happened. It does not guarantee what happens next.","q":"On a standard price chart, what does the horizontal axis show?","choices":["Price","Time","Company size","Trading volume"],"correct":1,"why":"The horizontal axis shows time. The vertical axis shows price."},{"title":"2. Read candlesticks","visual":"candles","text":"A candlestick summarizes four prices from one interval. Open is the first price in that interval. Close is the last price. High is the highest price reached. Low is the lowest price reached. The thick rectangle is called the body. The thin lines extending from it are wicks, sometimes called shadows. The top of the upper wick marks the high. The bottom of the lower wick marks the low.\n\nA green candle usually means the close finished above the open. A red candle usually means the close finished below the open. For a green candle, the bottom of the body is the open and the top is the close. For a red candle, the top of the body is the open and the bottom is the close. A long body shows a larger gap between open and close. A long upper wick means price reached higher but moved down before the interval ended. A long lower wick means price fell lower but recovered before the close. A candle is one piece of evidence. Its location and nearby candles matter.","q":"What does the upper wick of a candlestick show?","choices":["The highest price reached during the interval","The opening price only","The closing price only","The total number of shares traded"],"correct":0,"why":"The upper wick reaches from the top of the body to the highest price reached during that interval."},{"title":"3. Understand market trends","text":"A trend describes the direction of a series of price swings. In an uptrend, buyers are pushing price to higher highs, while pullbacks tend to stop at higher lows. In a downtrend, rallies tend to stop at lower highs and declines make lower lows. A sideways market moves between an upper area and a lower area without consistently making progress in either direction.\n\nLook for several swings before naming a trend. One large green candle does not establish an uptrend, and one red candle does not end one. Mark recent peaks and pullback lows, then compare them. If both are moving higher, the structure supports an uptrend. If both are moving lower, it supports a downtrend. Also compare timeframes. A stock can be in a longer-term uptrend while having a short-term pullback. Describe what the chart shows rather than predicting what must happen next.","q":"Which sequence best supports an established uptrend?","choices":["Higher highs and higher lows","Lower highs and lower lows","Equal highs with falling lows","One unusually large green candle"],"correct":0,"why":"Higher highs and higher lows show upward swings advancing while pullbacks hold at higher levels."},{"title":"4. Find support and resistance","text":"Support is a price zone where declines have repeatedly slowed or reversed. It suggests buyers have been willing to enter around that area. Resistance is a zone where advances have repeatedly stalled. It suggests sellers have appeared around that area. A previous swing low can become support, while a previous swing high can become resistance.\n\nTreat these as zones rather than exact prices. Price can move a little above or below a zone and still return. Repeated reactions can make an area useful to monitor, but repeated tests can also weaken it. Neither support nor resistance is guaranteed to hold. For example, if price approaches $50 several times and rebounds, $50 may be a support area. If price repeatedly rises toward $60 and falls, $60 may be resistance. A close beyond a zone can signal that the balance between buyers and sellers is changing.","q":"Price repeatedly falls toward $50 and rebounds. What is $50 acting as?","choices":["Resistance","Support","A moving average","A price target"],"correct":1,"why":"Repeated rebounds around $50 suggest buyers have appeared in that area. Support can still fail later."},{"title":"5. Recognize breakouts and false breakouts","text":"A breakout happens when price moves beyond a support or resistance zone. A move above resistance can show buyers are accepting higher prices. A move below support can show sellers are willing to trade lower. A wick that briefly crosses a level is weaker evidence than a candle that closes beyond it.\n\nA retest happens when price returns to the broken zone after the initial move. If former resistance acts as support and price moves upward again, that adds evidence that the breakout may be holding. A false breakout happens when price moves outside a range but quickly falls back inside it. This can trap people who assumed the first move would continue. Check the candle close, the broader trend, and what happens after the break. A breakout is never a guarantee. Decide what would show that the idea has failed before treating it as confirmed.","q":"What adds the strongest evidence to a resistance breakout?","choices":["Price briefly touches resistance","A close above resistance followed by a successful retest","A single wick above resistance","A rising price with no visible level"],"correct":1,"why":"A close and a successful retest show that price held beyond the old resistance area. This is evidence, not certainty."},{"title":"6. Use moving averages carefully","text":"A moving average smooths a series of closing prices. A simple moving average, or SMA, adds the closes from a chosen number of candles and divides by that number. A 10-period average uses the last 10 candles on the selected chart. On a one-minute chart, those periods are minutes. On a daily chart, they are days.\n\nA shorter average responds quickly to price changes. A longer average moves more slowly and can help show a broader direction. Some chart readers compare price with an average or compare a short average with a long one. These are ways to describe past movement, not reliable predictions. Moving averages lag because they use prices that have already happened. In a sideways market, they can repeatedly cross and produce confusing signals. Use them as supporting context alongside swing highs, swing lows, and support or resistance.","q":"What is an important limitation of a moving average?","choices":["It predicts the exact next price","It uses past prices and can lag","It only works on red candles","It shows the exact number of buyers"],"correct":1,"why":"A moving average summarizes past prices. It reacts after price changes and cannot predict the future."},{"title":"7. Understand trading volume and liquidity","text":"Volume measures how many shares changed hands during a selected interval. A volume bar is often shown below the price chart. A taller bar means more shares traded during that period. Volume is different from price. A stock can rise on low volume or fall on high volume. The volume bar does not tell you by itself whether buyers or sellers were more powerful, because every completed trade has both sides.\n\nLiquidity describes how easily shares can be bought or sold without causing a large price change. Highly liquid shares usually have many buyers and sellers and tighter bid-ask spreads. Lower liquidity can make prices jump more when an order arrives. In chart reading, volume can help judge how much activity accompanied a move. A breakout on unusually high volume may show stronger participation, but it still does not guarantee that the move will continue.","q":"What does a taller volume bar usually mean?","choices":["The share price is higher","More shares traded during that interval","The company has a larger market cap","The stock is guaranteed to rise"],"correct":1,"why":"A taller volume bar represents more shares traded during the selected interval.","visual":"volume"},{"title":"8. Plan position size","text":"Position size is the number of shares in a holding. It affects how much of your virtual portfolio depends on one company. Start by calculating the order value: share price multiplied by the number of shares. If a share costs $50 and you buy 10 shares, the position costs $500. If the portfolio is worth $10,000, that position represents 5% of the portfolio.\n\nOrder value and risk are different. Risk also depends on how far price could move against the position. For a simple example, 10 shares bought at $50 with a planned exit at $47 would have an estimated $30 difference before fees or slippage. The calculation is 10 multiplied by the $3 per-share difference. A stop does not guarantee the actual exit price. Work out the possible loss and the position's share of the portfolio before placing an order. A smaller position limits the effect of one company, but cannot remove market risk.","q":"Your virtual portfolio is $10,000. What is 5% of its value?","choices":["$50","$500","$5,000","$10,000"],"correct":1,"why":"Five percent of $10,000 is $500. Divide that amount by the share price to estimate an order quantity."},{"title":"9. Understand risk and reward","text":"Risk is the amount you could lose if price moves against your idea. Reward is the amount you might gain if price reaches a planned target. A reward-to-risk ratio compares those two distances. For example, an entry at $50, an invalidation level at $47, and a possible target at $56 create $3 of risk and $6 of potential reward per share. That is a 2-to-1 potential reward-to-risk ratio. It does not mean the target will be reached.\n\nChoose an invalidation point based on the chart idea, not on a number that simply makes the calculation look attractive. A stop order cannot eliminate risk. Price can move quickly, skip over a level, or execute at a worse price. This is called slippage. An overnight gap can also move price beyond the planned exit. Risk calculations are estimates for planning and comparison, not guarantees about the final result.","q":"Why define an exit level before entering a trade?","choices":["To remove all risk","To identify when the trade idea is no longer valid","To guarantee a profit","To make every trade the same size"],"correct":1,"why":"A planned exit helps identify when the original idea no longer makes sense. It cannot remove all risk or guarantee an execution price."},{"title":"10. Diversify your portfolio","text":"Diversification means spreading a portfolio across different companies, industries, or types of exposure. If most of a portfolio is invested in one company, news about that business can strongly affect the entire account. Holding several companies from different sectors can reduce dependence on one business or industry.\n\nCount the number of holdings, but also consider what drives them. Five technology companies may all react to the same industry changes. Five companies in different sectors may have more varied business risks. Companies can still move together during a broad market decline, so diversification does not eliminate risk or guarantee a positive result. Review the proportion of the portfolio held in each company and ask whether several positions depend on the same event or economic condition.","q":"Which virtual portfolio is more diversified?","choices":["Five companies from the same industry","One company in five different sectors","Five companies that depend on one commodity","One company held in five separate orders"],"correct":1,"why":"Different sectors can respond differently to economic conditions, reducing reliance on one industry."},{"title":"11. Build an entry and exit plan","text":"A plan explains what you are watching and what evidence would change your mind. Before entering, identify the chart setup, the relevant support or resistance zone, the condition that would invalidate the idea, and the number of shares. Decide how you would respond if price rises, falls, or stays sideways. This makes the decision easier to review later.\n\nFor a resistance breakout, you might wait for a candle to close above the zone and then see whether price holds during a retest. If price falls back into the old range, that weakens the breakout idea. Avoid choosing an entry only because a candle is green or price is moving quickly. The quality of a decision depends on the evidence and the plan, not just on whether the trade later made a profit. Review the plan after the trade to see which assumptions were useful.","q":"After a resistance breakout, what may provide useful confirmation?","choices":["Price retests the zone and holds above it","Price falls back into the old range","You enter only because the candle is green","The stock has a familiar company name"],"correct":0,"why":"A successful retest suggests former resistance may be acting as support. It is evidence, not a guarantee."},{"title":"12. Recognize chart patterns","kind":"pattern","patternOptions":["doubleTop","doubleBottom","headShoulders","ascendingTriangle","descendingTriangle","symmetricalTriangle","bullFlag","bearFlag","risingWedge","fallingWedge","risingChannel","fallingChannel","sidewaysRange"],"text":"Chart patterns describe the shape price forms across several swings. An uptrend has rising swing highs and rising swing lows. A downtrend has falling swing highs and falling swing lows. A sideways range moves repeatedly between a similar upper zone and lower zone. Other patterns form when price tests similar highs or lows, or when the trading range gradually narrows.\n\nTo recognize a pattern, find several clear turning points. Compare the highs with earlier highs and the lows with earlier lows. Check whether the latest move has actually closed beyond the range or only formed a wick. Patterns describe past price action. They do not predict the future with certainty. Short samples of random movement can resemble familiar shapes, so look for clear structure and context. The practice chart will show one pattern at a time.","q":"Which pattern is shown in the chart?","choices":["Double top","Head and shoulders","Triangle","Channel"],"correct":0,"why":"Compare the peaks and troughs in the chart. A double top has two similar peaks separated by a pullback.","visual":"pattern"},{"title":"13. Double tops and double bottoms","kind":"pattern","patternOptions":["doubleTop","doubleBottom"],"text":"A double top forms when price rises to a high area, pulls back, and then returns to a similar high area before declining again. The two peaks do not need to be exactly equal. The pullback between them creates a level often called the neckline. A close below that neckline can add evidence that the pattern is complete. A double bottom is the opposite shape: price falls to a low area, rebounds, then returns to a similar low area. A move above the rebound high can add evidence of a completed double bottom.\n\nDo not label every pair of nearby peaks or lows as a double pattern. Look for a clear reaction between the two tests and wait for the relevant break before calling it confirmed. The pattern can fail, and price can continue in its prior direction. The practice chart will generate either a double top or a double bottom.","q":"What feature separates the two peaks of a double top?","choices":["A pullback between two similar highs","A long straight upward line","Three rising swing lows","A series of equal-volume bars"],"correct":0,"why":"A double top has two peaks near a similar price area with a meaningful pullback between them.","visual":"pattern"},{"title":"14. Head and shoulders patterns","kind":"pattern","patternOptions":["headShoulders","inverseHeadShoulders"],"text":"A standard head and shoulders pattern has three peaks. The middle peak, called the head, is higher than the two outer peaks, called the shoulders. A neckline connects the pullback lows between those peaks. A move below the neckline may suggest that the previous uptrend is weakening. The inverse head and shoulders is the flipped version. It has three troughs, with the middle trough lower than the two outer troughs. A move above its neckline may suggest improving upward structure.\n\nThe shoulders are not always identical, and the neckline can slope. Look for the overall three-part shape rather than perfect symmetry. A pattern is not complete just because the three peaks or troughs appear. The neckline break is an important confirmation clue, but it can still fail. The chart practice shows either the standard or inverse form.","q":"In a standard head and shoulders pattern, which peak is usually highest?","choices":["The left shoulder","The head in the middle","The right shoulder","All three must be equal"],"correct":1,"why":"The central head is higher than the left and right shoulders.","visual":"pattern"},{"title":"15. Ascending, descending, and symmetrical triangles","kind":"pattern","patternOptions":["ascendingTriangle","descendingTriangle","symmetricalTriangle"],"text":"A triangle forms as price swings become more compressed between converging boundaries. In an ascending triangle, the upper resistance area is relatively flat while the pullback lows rise. In a descending triangle, the lower support area is relatively flat while rally highs fall. In a symmetrical triangle, both the highs and lows move toward each other, creating two sloping boundaries.\n\nA triangle is a compression pattern, not an automatic signal. The direction of a later break matters more than the name of the shape. Watch for a candle close beyond one of the boundaries and consider whether activity increases. Price can also break out briefly and return inside the triangle. The chart practice will generate one of these three triangle types. Compare the slope of the upper and lower boundaries.","q":"An ascending triangle usually has which structure?","choices":["Flat upper resistance and rising lows","Flat lower support and falling highs","Both boundaries sloping down in parallel","Two equal peaks with a neckline"],"correct":0,"why":"An ascending triangle has a relatively flat upper boundary and a sequence of higher lows.","visual":"pattern"},{"title":"16. Flags and pennants","kind":"pattern","patternOptions":["bullFlag","bearFlag","bullPennant","bearPennant"],"text":"A flag or pennant usually appears after a sharp directional move called the flagpole. A flag is a short consolidation that often looks like a small channel leaning against the prior move. A pennant is a compact triangle where the short-term highs and lows converge. A bullish version follows a sharp rise and pauses. A bearish version follows a sharp fall and pauses.\n\nThe pause is the pattern's main feature. Do not confuse a flagpole with the consolidation that follows it. A breakout from the small formation may show that the earlier move is resuming, but it can fail. Compare the size of the pause with the move before it, and look for a clear boundary break. The practice chart will show a bullish or bearish flag or pennant.","q":"What is the flagpole in a flag or pennant pattern?","choices":["The sharp move that occurs before the short consolidation","The horizontal axis of the chart","The final candle after the breakout","The average of the last ten prices"],"correct":0,"why":"The flagpole is the strong directional price move that appears before the flag or pennant consolidates.","visual":"pattern"},{"title":"17. Rising and falling wedges","kind":"pattern","patternOptions":["risingWedge","fallingWedge"],"text":"A wedge forms when price moves between two converging trend lines. In a rising wedge, both the highs and lows generally rise, but the price swings become narrower. In a falling wedge, both highs and lows generally fall while the range narrows. These shapes can look like channels at first, so compare the slopes of both boundaries and check whether the distance between them is shrinking.\n\nA wedge describes compression. Some chart readers watch for a break in the opposite direction of the wedge's slope, but that is not guaranteed. Wait for price to move beyond a boundary and check whether it holds. A brief wick outside the wedge can be a false break. The practice chart shows either a rising or falling wedge so you can compare the converging lines.","q":"What makes a wedge different from a parallel channel?","choices":["Its two boundaries converge toward each other","It always has exactly two candles","It has no swing highs or lows","Its boundaries are always horizontal"],"correct":0,"why":"A wedge has converging boundaries. A parallel channel keeps roughly the same distance between its trend lines.","visual":"pattern"},{"title":"18. Channels and sideways ranges","kind":"pattern","patternOptions":["risingChannel","fallingChannel","sidewaysRange"],"text":"A channel forms when price repeatedly moves between two roughly parallel boundaries. In a rising channel, both boundaries slope upward. In a falling channel, both slope downward. Price can move back and forth between the upper and lower sides while keeping a similar overall slope. A sideways range has roughly horizontal boundaries, with price repeatedly testing a similar upper area and lower area.\n\nChannels and ranges help describe structure, but their boundaries are not exact. A brief move beyond a line may return inside. Look for multiple reactions before drawing the boundaries, and do not force a channel onto a chart with unclear swings. A closing price outside the structure can suggest a change, but more evidence may be needed. The practice chart will show a rising channel, falling channel, or sideways range.","q":"Which description best matches a sideways range?","choices":["Price oscillates between fairly horizontal upper and lower zones","Highs and lows both rise in parallel","Price forms a head between two shoulders","The trading range narrows into a point"],"correct":0,"why":"A sideways range moves back and forth between an upper and lower area without a consistent overall slope.","visual":"pattern"}];;
const quests=[
{id:"inspect",title:"Explore the market",desc:"Select a company and inspect its price chart.",done:()=>stats.inspectViewed},
{id:"interval",title:"Change the chart interval",desc:"Switch from 1 second to a different chart interval.",done:()=>stats.intervalViewed},
{id:"buy",title:"Place your first buy",desc:"Buy at least one share and review the trade breakdown.",done:()=>history.some(t=>t.side==="buy")},
{id:"sector",title:"Compare two sectors",desc:"Open a company in a different sector after your first buy.",done:()=>stats.sectorViewed},
{id:"size",title:"Use measured position sizing",desc:"Place a buy that is no more than 10% of portfolio value.",done:()=>stats.sizedBuy},
{id:"sell",title:"Complete your first sale",desc:"Sell at least one share from a position.",done:()=>history.some(t=>t.side==="sell")},
{id:"lessons3",title:"Pass three chart lessons",desc:"Answer three different Chart School questions correctly.",done:()=>lessonVisits.size>=3},
{id:"day",title:"Complete a trading day",desc:"Reach 4:00 PM and complete a trading session.",done:()=>day>1},
{id:"candles",title:"Read candlesticks",desc:"Switch to candlestick view and inspect candle bodies and wicks.",done:()=>stats.candlesViewed},
{id:"longer",title:"Zoom out",desc:"Select the daily chart interval.",done:()=>stats.intervalLongViewed},
{id:"two",title:"Build a two-company portfolio",desc:"Own shares in at least two different companies.",done:()=>Object.keys(holdings).length>=2},
{id:"momentum",title:"Find positive momentum",desc:"Place a buy when the recent short-term trend is positive.",done:()=>stats.boughtWithUptrend},
{id:"partial",title:"Take a partial exit",desc:"Sell part of a holding while keeping at least one share.",done:()=>stats.partialSale},
{id:"support",title:"Learn support and resistance",desc:"Pass the Support and resistance lesson.",done:()=>lessonVisits.has(1)},
{id:"average",title:"Understand moving averages",desc:"Pass the Moving averages lesson.",done:()=>lessonVisits.has(4)},
{id:"breakout",title:"Study breakouts",desc:"Pass the Breakouts and false breakouts lesson.",done:()=>lessonVisits.has(3)},
{id:"lessons6",title:"Pass six Chart School lessons",desc:"Answer six different lesson questions correctly.",done:()=>lessonVisits.size>=6},
{id:"profit",title:"Record a profitable sale",desc:"Complete a sale above your average purchase cost.",done:()=>stats.profitableSale},
{id:"trades",title:"Build trading experience",desc:"Complete three or more buy and sell orders.",done:()=>history.length>=3},
{id:"twoDays",title:"Trade across two sessions",desc:"Advance to Day 2 and continue trading.",done:()=>day>=2}
];
let companies=[],cash=10000,initialCash=10000,holdings={},history=[],journal=[],day=1,tick=0,marketOpen=true,side="buy",selected="AAPL",interval="1s",chartType="line",lessonIndex=0,lessonPhase="study",lessonVisits=new Set(),completedQuests=new Set(),lessonAnswers={},lessonQuestions={},finalQuiz=[],finalQuizIndex=0,finalQuizAnswer=null,finalQuizResults=[],finalQuizComplete=false,stats={},timer=null,toastTimer=null,dayStartValue=10000,dayStartCash=10000,dayStartHistory=0,firstSector="",pausedForFeedback=false,challengeIndex=0,challengeDone=new Set(),patternAnswer=null,patternData=[],patternLabel="",playerUsername="",localProfiles={},keepSavedLeaderboardValue=false;
const LOCAL_PROFILES_KEY="marketsim_local_players_v3", LAST_USERNAME_KEY="marketsim_last_username_v3", LOCKED_ACCOUNT_KEY="marketsim_locked_username_v4";const DAY_SECONDS=23400;
const backendConfig=window.MARKETSIM_BACKEND_CONFIG||{};
const supabaseClient=window.supabase?.createClient&&backendConfig.supabaseUrl&&backendConfig.publishableKey
 ? window.supabase.createClient(backendConfig.supabaseUrl,backendConfig.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})
 : null;
window.marketSimSupabase=supabaseClient;
let onlineMode=false,currentAuthUser=null,marketChannel=null,onlineRefreshTimer=null,onlinePriceTimer=null,onlinePriceRefreshBusy=false,clockTimer=null,leaderboardCache=[],pendingOnlineUser=null,accountMode="signup";
let onlineDailyReportChecked="";
function freshStats(){return {inspectViewed:false,intervalViewed:false,intervalLongViewed:false,sectorViewed:false,sizedBuy:false,candlesViewed:false,boughtWithUptrend:false,partialSale:false,profitableSale:false}}
function normalNoise(){
 let u=0,v=0;while(u===0)u=Math.random();while(v===0)v=Math.random();
 return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);
}
function makeRandomHistory(c){
 const dailyVol=c.vol*Math.sqrt(DAY_SECONDS);
 let price=c.price*(.88+Math.random()*.24),daily=[];
 for(let i=0;i<42;i++){
  const open=price,move=clamp(normalNoise()*dailyVol*.72,-.13,.13);
  const close=Math.max(.75,open*(1+move));
  const high=Math.max(open,close)*(1+Math.abs(normalNoise())*dailyVol*.35);
  const low=Math.min(open,close)*(1-Math.abs(normalNoise())*dailyVol*.35);
  daily.push({day:i-41,open,high,low,close});price=close;
 }
 const scale=c.price/price;
 c.dayBars=daily.map(b=>({...b,open:b.open*scale,high:b.high*scale,low:b.low*scale,close:b.close*scale}));
 c.dayOpen=c.price;c.dayStart=c.price;c.dayHigh=c.price;c.dayLow=c.price;
 c.history=[c.price];c.candles=[];let p=c.price;
 for(let i=0;i<1200;i++){
  const previous=p,change=normalNoise()*c.vol;
  p=Math.max(.75,previous*(1+change));
  c.history.push(p);
  c.candles.push({open:previous,high:Math.max(previous,p)*(1+Math.abs(normalNoise())*c.vol*.12),low:Math.min(previous,p)*(1-Math.abs(normalNoise())*c.vol*.55),close:p,second:i-1199,volume:Math.max(1000,Math.round(Math.random()*500000))});
 }
 const adjust=c.price/p;
 c.history=c.history.map(v=>v*adjust);
 c.candles=c.candles.map(v=>({...v,open:v.open*adjust,high:v.high*adjust,low:v.low*adjust,close:v.close*adjust}));
 c.dayBars=c.dayBars.map(b=>({...b,open:b.open*adjust,high:b.high*adjust,low:b.low*adjust,close:b.close*adjust}));
}
function initializeMarket(){
 companies=seed.map(stock=>{
  const item={...stock,price:stock.price*(.985+Math.random()*.03)};
  makeRandomHistory(item);if(row){item.dayOpen=Number(row.day_open)||item.price;item.dayStart=item.dayOpen;item.dayHigh=Number(row.day_high)||item.price;item.dayLow=Number(row.day_low)||item.price;}return item;
 });
 day=1;tick=0;marketOpen=true;selected=company(selected)&&(!company(selected).hidden||(holdings[selected]?.shares||0)>0)?selected:"AAPL";side="buy";interval="1s";chartType="line";
 dayStartValue=cash+Object.entries(holdings).reduce((sum,[ticker,h])=>sum+h.shares*(company(ticker)?.dayOpen||company(ticker)?.price||0),0);dayStartCash=cash;dayStartHistory=history.length;pausedForFeedback=false;
 $("quantity").value=5;$("dailyModal").classList.add("hidden");$("tradeFeedbackModal").classList.add("hidden");
 renderAll();renderTools();
 if(timer)clearInterval(timer);
 timer=setInterval(marketTick,1000);
}
function company(t){return companies.find(c=>c.ticker===t)}
function holdingValue(t){let h=holdings[t];return h?h.shares*company(t).price:0}
function portfolio(){return cash+Object.keys(holdings).reduce((s,t)=>s+holdingValue(t),0)}
function invested(){return Object.keys(holdings).reduce((s,t)=>s+holdingValue(t),0)}
function totalReturn(){return portfolio()-initialCash}
function dayMove(c){return(c.price/c.dayStart-1)*100}
function clockTime(){let total=9*3600+30*60+tick,h=Math.floor(total/3600),m=Math.floor(total%3600/60),s=total%60;return String(h).padStart(2,"0")+":"+String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")}
function company(t){return companies.find(c=>c.ticker===t)}
function holdingValue(t){let h=holdings[t];return h?h.shares*company(t).price:0}
function portfolio(){return cash+Object.keys(holdings).reduce((s,t)=>s+holdingValue(t),0)}
function invested(){return Object.keys(holdings).reduce((s,t)=>s+holdingValue(t),0)}
function totalReturn(){return portfolio()-initialCash}
function dayMove(c){return(c.price/c.dayStart-1)*100}

function updateMarketStatusUI(){
 const status=$("marketStatusBar"),banner=$("marketClosedBanner");
 if(status)status.classList.toggle("closed",!marketOpen);
 if(banner){
  banner.classList.toggle("hidden",marketOpen);
  banner.setAttribute("aria-hidden",marketOpen?"true":"false");
 }
}
function renderMetrics(){
 let val=portfolio(),ret=totalReturn(),visibleCompanies=companies.filter(c=>!c.hidden),mv=visibleCompanies.reduce((s,c)=>s+dayMove(c),0)/Math.max(1,visibleCompanies.length);
 $("portfolioValue").textContent=money(val);$("cashValue").textContent=money(cash);$("stickyCashValue").textContent=money(cash);$("investedValue").textContent=money(invested());
 $("totalReturn").textContent=(ret>=0?"+":"")+money(ret)+" ("+pct(ret/initialCash*100)+")";$("totalReturn").className=ret>=0?"positive":"negative";
 $("holdingsCount").textContent=Object.keys(holdings).length+" OPEN POSITIONS";$("positionCount").textContent=Object.keys(holdings).length;
 $("marketMove").textContent=pct(mv);$("marketMove").className="metric-value "+(mv>=0?"positive":"negative");
 $("marketClock").textContent="DAY "+String(day).padStart(2,"0")+" · "+(onlineMode?easternClock():clockTime());
 $("marketState").textContent=marketOpen?"MARKET OPEN":"MARKET CLOSED";
 updateMarketStatusUI();
}function formatMarketCap(billions){return billions>=1000?"$"+(billions/1000).toFixed(2)+"T":"$"+billions.toFixed(0)+"B"}
function logoUrl(c){return "https://cdn.simpleicons.org/"+c.logoSlug;}
function logoFallback(c){return "https://www.google.com/s2/favicons?domain="+encodeURIComponent(c.domain)+"&sz=64";}
function companyLogo(c,className){return '<img class="'+className+'" src="'+logoUrl(c)+'" data-fallback="'+logoFallback(c)+'" alt="'+escapeText(c.name)+' logo" onerror="this.onerror=null;this.src=this.dataset.fallback">';}
function renderStocks(){
 const q=$("stockSearch").value.toLowerCase();
 const rows=companies.filter(c=>(!c.hidden||(holdings[c.ticker]?.shares||0)>0)&&(c.name+" "+c.ticker+" "+c.sector).toLowerCase().includes(q));
 const body=$("stockRows"),signature=rows.map(c=>c.ticker).join("|");
 if(body.dataset.signature!==signature){
  body.dataset.signature=signature;
  body.innerHTML=rows.map(c=>{let ch=dayMove(c);return '<tr data-stock="'+c.ticker+'" class="'+(selected===c.ticker?"selected-row":"")+'"><td><div class="company-cell">'+companyLogo(c,"company-logo")+'<span class="company-meta">'+c.name+'<small>'+c.ticker+' · '+c.sector+'</small></span></div></td><td>'+money(c.price)+'</td><td class="'+(ch>=0?"positive":"negative")+'">'+pct(ch)+'</td><td>'+formatMarketCap(c.cap)+'</td><td><button class="row-action" data-buy="'+c.ticker+'">Trade</button></td></tr>'}).join("")||'<tr><td colspan="5" class="search-empty">No companies match your search.</td></tr>';
  return;
 }
 rows.forEach(c=>{
  const row=body.querySelector('tr[data-stock="'+c.ticker+'"]');
  if(!row)return;
  const ch=dayMove(c),cells=row.children;
  row.className=selected===c.ticker?"selected-row":"";
  cells[1].textContent=money(c.price);
  cells[2].textContent=pct(ch);
  cells[2].className=ch>=0?"positive":"negative";
  cells[3].textContent=formatMarketCap(c.cap);
 });
}
function intervalSeconds(){return interval==="1s"?1:interval==="1m"?60:DAY_SECONDS}
function buildBars(c){
 if(interval==="1d")return (marketOpen?[...c.dayBars,{key:day,open:c.dayOpen,high:c.dayHigh,low:c.dayLow,close:c.price,day}]:c.dayBars).slice(-100);
 const size=intervalSeconds(),source=c.candles.slice(-size*100),map=new Map();
 source.forEach(v=>{
  const key=Math.floor((v.second-1)/size),bar=map.get(key);
  if(!bar)map.set(key,{key,open:v.open,high:v.high,low:v.low,close:v.close,second:v.second});
  else{bar.high=Math.max(bar.high,v.high);bar.low=Math.min(bar.low,v.low);bar.close=v.close}
 });
 return [...map.values()].slice(-100);
}
function renderChart(){
 const c=company(selected),canvas=$("priceChart"),ctx=canvas.getContext("2d"),w=canvas.clientWidth,h=canvas.clientHeight,dpr=window.devicePixelRatio||1;
 canvas.width=w*dpr;canvas.height=h*dpr;
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
 let bars=buildBars(c);if(!bars.length)bars=[{key:0,open:c.price,high:c.price,low:c.price,close:c.price,second:tick}];
 const prices=bars.flatMap(v=>[v.high,v.low]),positionForScale=holdings[selected];if(positionForScale?.shares>0)prices.push(positionForScale.cost);const loRaw=Math.min(...prices),hiRaw=Math.max(...prices),pad=(hiRaw-loRaw)*.16||c.price*.01,lo=loRaw-pad,hi=hiRaw+pad;
 const left=58,right=12,top=12,bottom=25,cw=w-left-right,ch=h-top-bottom,step=cw/bars.length,x=i=>left+(i+.5)*step,y=v=>top+(hi-v)/(hi-lo)*ch;
 ctx.font='9px "DM Mono"';ctx.fillStyle="#718197";ctx.strokeStyle="#263447";
 for(let i=0;i<4;i++){const yy=top+i*ch/3;ctx.beginPath();ctx.moveTo(left,yy);ctx.lineTo(w-right,yy);ctx.stroke();ctx.fillText(money(hi-(hi-lo)*i/3),2,yy+3)}
 if(chartType==="candles"){
  const bw=Math.max(2,Math.min(10,step*.62));
  bars.forEach((v,i)=>{
   const xx=x(i),up=v.close>=v.open,col=up?"#38c995":"#f07878";
   const bodyTop=Math.min(y(v.open),y(v.close)),bodyH=Math.max(1.5,Math.abs(y(v.open)-y(v.close)));
   let wickTop=y(v.high),wickBottom=y(v.low);
   if(wickBottom-wickTop<1){const mid=(wickTop+wickBottom)/2;wickTop=mid-.5;wickBottom=mid+.5;}
   wickTop=clamp(wickTop,top,top+ch);wickBottom=clamp(wickBottom,top,top+ch);
   ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(xx,wickTop);ctx.lineTo(xx,wickBottom);ctx.stroke();
   ctx.fillRect(xx-bw/2,bodyTop,bw,bodyH);
  });
 }else{
  ctx.beginPath();bars.forEach((v,i)=>i?ctx.lineTo(x(i),y(v.close)):ctx.moveTo(x(i),y(v.close)));
  ctx.strokeStyle=bars[bars.length-1].close>=bars[0].open?"#38c995":"#f07878";ctx.lineWidth=2;ctx.stroke();
 }
 const position=holdings[selected];
 if(position&&position.shares>0&&position.cost>=lo&&position.cost<=hi){
  const avgY=y(position.cost),profitable=c.price>=position.cost;
  ctx.save();ctx.strokeStyle=profitable?"#65a9ff":"#f0a16b";ctx.fillStyle=profitable?"#9bc8ff":"#ffc18d";ctx.lineWidth=1.3;ctx.setLineDash([7,4]);
  ctx.beginPath();ctx.moveTo(left,avgY);ctx.lineTo(w-right,avgY);ctx.stroke();ctx.setLineDash([]);
  ctx.font='9px "DM Mono"';ctx.fillText("AVG BUY "+money(position.cost),left+5,clamp(avgY-5,10,h-8));ctx.restore();
 }
 const size=intervalSeconds(),firstKey=bars[0].key;
 history.filter(t=>t.ticker===selected).forEach(t=>{
  const tradeSecond=Number(t.absoluteSecond),key=interval==="1d"?Number(t.day):Number.isFinite(tradeSecond)?Math.floor((tradeSecond-1)/size):NaN;
  const idx=key-firstKey;if(!Number.isFinite(idx)||idx<0||idx>=bars.length)return;
  const xx=x(idx),yy=y(t.price),buy=t.side==="buy";
  ctx.fillStyle=buy?"#65a9ff":"#f3bd63";ctx.strokeStyle="#0b1018";ctx.lineWidth=2;ctx.beginPath();ctx.arc(xx,yy,5,0,Math.PI*2);ctx.fill();ctx.stroke();
  ctx.fillStyle=buy?"#9bc8ff":"#f3d18e";ctx.font='9px "DM Mono"';ctx.fillText(buy?"B":"S",xx+6,yy-7);
 });
 const labels=[bars[0],bars[Math.floor((bars.length-1)/2)],bars[bars.length-1]];
 ctx.fillStyle="#718197";ctx.font='9px "DM Mono"';
 labels.forEach((v,i)=>{
  let label="";
  if(interval==="1d")label="DAY "+(v.day<1?Math.abs(v.day)+" AGO":v.day);
  else{
   const raw=Number(v.second)||0,total=raw<0?16*3600+raw:9*3600+30*60+raw;
   const hh=String(Math.floor(total/3600)%24).padStart(2,"0"),mm=String(Math.floor(total%3600/60)).padStart(2,"0"),ss=String(Math.floor(total%60)).padStart(2,"0");
   label=interval==="1s"?hh+":"+mm+":"+ss:hh+":"+mm;
  }
  ctx.fillText(label,i===0?left:i===1?left+cw/2-10:w-right-35,h-6);
 });
 $("chartLow").textContent="LOW "+money(loRaw);$("chartHigh").textContent="HIGH "+money(hiRaw);
 $("chartVolume").textContent=interval.toUpperCase()+" · "+bars.length+" BARS";
 $("chartLabel").textContent=c.ticker+" · "+(chartType==="candles"?"CANDLESTICKS":"LINE")+" · "+interval.toUpperCase();
 $("chartTooltip").style.display="none";
}
function renderSelected(){let c=company(selected),d=c.price-c.dayStart,ch=dayMove(c);const selectedLogo=$("selectedLogo");if(selectedLogo.dataset.ticker!==c.ticker){selectedLogo.dataset.ticker=c.ticker;selectedLogo.dataset.fallback=logoFallback(c);selectedLogo.alt=c.name+" logo";selectedLogo.onerror=function(){this.onerror=null;this.src=this.dataset.fallback};selectedLogo.src=logoUrl(c);}$("selectedName").textContent=c.name;$("selectedTicker").textContent=c.ticker;$("selectedSector").textContent=c.sector;$("selectedPrice").textContent=money(c.price);$("selectedChange").textContent=(d>=0?"+":"")+money(d)+" ("+pct(ch)+")";$("selectedChange").className="price-change "+(d>=0?"positive":"negative");$("tradeTitle").textContent="Trade "+c.ticker;$("orderPrice").textContent=money(c.price);$("buyingPower").textContent=money(side==="buy"?cash:(holdings[c.ticker]?.shares||0));$("executeTrade").textContent=(side==="buy"?"Buy ":"Sell ")+c.ticker;$("executeTrade").className="execute-button "+(side==="sell"?"sell-mode":"");updateOrder();renderChart();renderSizing();updateRisk()}
function updateOrder(){let qty=Math.max(0,Math.floor(Number($("quantity").value)||0)),c=company(selected);$("orderTotal").textContent=money(qty*c.price);$("executeTrade").disabled=!marketOpen||qty<1||(side==="buy"?qty*c.price>cash+.0001:qty>(holdings[selected]?.shares||0));$("executeTrade").style.opacity=$("executeTrade").disabled?".45":"1"}
function renderSizing(){let c=company(selected),qty=Math.max(0,Math.floor(Number($("quantity").value)||0)),cap=portfolio()*.05,shares=Math.floor(cap/c.price);$("sizeGuide").textContent="5% practice example: up to "+shares+" shares ("+money(shares*c.price)+"). Your order is "+pct(qty*c.price/Math.max(1,portfolio())*100)+" of portfolio value."}
function renderHoldings(){$("holdingsList").innerHTML=Object.keys(holdings).length?Object.entries(holdings).map(([t,h])=>{let c=company(t),v=holdingValue(t),pl=v-h.shares*h.cost;return '<div class="holding-row"><div class="holding-left"><div class="holding-company">'+companyLogo(c,"holding-logo")+'<strong>'+c.name+'</strong></div><small>'+h.shares+' shares · avg '+money(h.cost)+'</small></div><div class="holding-right"><strong>'+money(v)+'</strong><span class="'+(pl>=0?"positive":"negative")+'">'+(pl>=0?"+":"")+money(pl)+'</span></div></div>'}).join(""):'<div class="empty-state">Your positions will appear here after your first trade.</div>'}
function renderProfitability(){let sells=history.filter(t=>t.side==="sell"),realized=sells.reduce((s,t)=>s+(t.realized||0),0),basis=sells.reduce((s,t)=>s+(t.costBasis||0),0),wins=sells.filter(t=>(t.realized||0)>0).length,rate=sells.length?wins/sells.length*100:0,profitPct=basis?realized/basis*100:0;$("profitabilityContent").innerHTML='<div class="profitability-main"><small>REALIZED PROFIT / LOSS</small><strong class="'+(realized>=0?"positive":"negative")+'">'+(realized>=0?"+":"")+money(realized)+'</strong></div><div class="profitability-grid"><div><small>PROFITABILITY</small><strong class="'+(profitPct>=0?"positive":"negative")+'">'+pct(profitPct)+'</strong></div><div><small>WIN RATE</small><strong>'+pct(rate)+'</strong></div><div><small>SELLS CLOSED</small><strong>'+sells.length+'</strong></div></div><p class="profitability-note">Based on completed sales only. Open positions are not included.</p>'}
function renderProfitability(){let sells=history.filter(t=>t.side==="sell"),realized=sells.reduce((s,t)=>s+(t.realized||0),0),basis=sells.reduce((s,t)=>s+(t.costBasis||0),0),wins=sells.filter(t=>(t.realized||0)>0).length,rate=sells.length?wins/sells.length*100:0,profitPct=basis?realized/basis*100:0;$("profitabilityContent").innerHTML='<div class="profitability-main"><small>REALIZED PROFIT / LOSS</small><strong class="'+(realized>=0?"positive":"negative")+'">'+(realized>=0?"+":"")+money(realized)+'</strong></div><div class="profitability-grid"><div><small>PROFITABILITY</small><strong class="'+(profitPct>=0?"positive":"negative")+'">'+pct(profitPct)+'</strong></div><div><small>WIN RATE</small><strong>'+pct(rate)+'</strong></div><div><small>SELLS CLOSED</small><strong>'+sells.length+'</strong></div></div><p class="profitability-note">Based on completed sales only. Open positions are not included.</p>'}
function renderHistory(){$("tradeCount").textContent=history.length+" TRADES";$("tradeHistory").innerHTML=history.length?history.slice(0,7).map(t=>'<div class="history-row"><div class="history-left"><strong>'+t.ticker+' · '+t.shares+' shares</strong><small>'+t.time+' · '+t.dayLabel+'</small></div><div class="history-right"><span class="history-type '+(t.side==="buy"?"positive":"negative")+'">'+t.side.toUpperCase()+'</span><strong>'+money(t.total)+'</strong></div></div>').join(""):'<div class="empty-state">Your completed trades will show here.</div>'}
function renderQuests(){
  quests.forEach(q=>{if(q.done())completedQuests.add(q.id)});
  const count=completedQuests.size,next=quests.findIndex(q=>!completedQuests.has(q.id)),q=quests[next];
  $("questSummary").textContent=count+" / "+quests.length+" COMPLETE";
  $("questBar").style.width=(count/quests.length*100)+"%";
  $("questList").innerHTML=q?'<div class="quest-row active-quest"><span class="quest-check">'+String(next+1).padStart(2,"0")+'</span><div><strong>'+q.title+'</strong><p>'+q.desc+'</p><small>Complete this objective to unlock the next quest.</small></div><span class="quest-state">ACTIVE</span></div>':'<div class="quest-row quest-done"><span class="quest-check">✓</span><div><strong>All '+quests.length+' quests complete</strong><p>You have completed the current learning path.</p></div><span class="quest-state">DONE</span></div>';
  savePlayerProgress();
}
function renderLesson(){
 const practice=$("lessonPractice"),patternWrap=$("lessonPatternWrap"),prev=$("prevLesson"),next=$("nextLesson"),panel=$("learningPanel");
 function showVisual(question){
  const visual=question?.visual||"";
  $("chartBasicsVisual").classList.toggle("hidden",visual!=="charts");
  $("candleDiagram").classList.toggle("hidden",visual!=="candles");
  $("volumeDiagram").classList.toggle("hidden",visual!=="volume");
  patternWrap.classList.toggle("hidden",visual!=="pattern");
  if(visual==="pattern"&&question.patternData){patternData=question.patternData.slice();patternLabel=question.patternLabel||"";drawPattern()}
 }
 if(lessonPhase==="final"){
  panel.classList.add("final-quiz-mode");$("lessonStudy").classList.add("hidden");$("lessonControls").classList.add("hidden");prev.disabled=true;practice.classList.remove("hidden");
  if(finalQuizComplete){
   const score=finalQuizResults.filter(Boolean).length,total=finalQuiz.length,missed=total-score;
   $("lessonPhaseLabel").textContent="FINAL RESULTS";$("lessonProgress").textContent="QUIZ COMPLETE";
   $("lessonQuestion").textContent="Your final mark: "+score+" / "+total+" ("+Math.round(score/total*100)+"%)";
   $("lessonChoices").innerHTML="";$("lessonAnswer").textContent=missed===0?"Perfect score. You answered every question correctly.":"You got "+missed+" question"+(missed===1?"":"s")+" incorrect. Review the lessons before trying again.";
   next.textContent="Retry quiz";next.disabled=false;showVisual(null);return;
  }
  const question=finalQuiz[finalQuizIndex];showVisual(question);
  $("lessonPhaseLabel").textContent="FINAL QUIZ · MIXED QUESTIONS";$("lessonProgress").textContent="QUESTION "+(finalQuizIndex+1)+" OF "+finalQuiz.length;
  $("lessonQuestion").textContent=question.q;
  $("lessonChoices").innerHTML=question.choices.map((choice,i)=>'<button class="lesson-choice '+(finalQuizAnswer===i?(i===question.correct?"correct":"incorrect"):"")+'" data-final-answer="'+i+'" '+(finalQuizAnswer!==null?"disabled":"")+'>'+String.fromCharCode(65+i)+". "+choice+'</button>').join("");
  if(finalQuizAnswer===null){$("lessonAnswer").textContent="Choose the best answer.";next.textContent="Next question";next.disabled=true}
  else if(finalQuizAnswer===question.correct){$("lessonAnswer").textContent="Correct. "+question.why;next.textContent=finalQuizIndex===finalQuiz.length-1?"See final mark":"Next question";next.disabled=false}
  else{$("lessonAnswer").textContent="Incorrect. Correct answer: "+question.choices[question.correct]+". "+question.why;next.textContent=finalQuizIndex===finalQuiz.length-1?"See final mark":"Next question";next.disabled=false}
  return;
 }
 panel.classList.remove("final-quiz-mode");$("lessonStudy").classList.remove("hidden");$("lessonControls").classList.remove("hidden");practice.classList.remove("hidden");
 const lesson=lessons[lessonIndex],question=prepareLessonQuestion(lessonIndex),answer=lessonAnswers[lessonIndex],passed=answer===question.correct;
 $("lessonProgress").textContent="LESSON "+(lessonIndex+1)+" OF "+lessons.length;$("lessonTitle").textContent=lesson.title;$("lessonText").textContent=lesson.text;
 if(lessonPhase==="study"){
  showVisual(null);
  $("lessonPhaseLabel").textContent="LESSON QUIZ";$("lessonQuestion").textContent="Read the lesson first";$("lessonChoices").innerHTML="";
  $("lessonAnswer").textContent="The question stays here while you study. Start the quiz when you are ready.";next.textContent="Start lesson quiz";next.disabled=false;
 }else{
  showVisual(question);
  $("lessonPhaseLabel").textContent="QUESTION "+(lessonIndex+1)+" · CHECK YOUR UNDERSTANDING";$("lessonQuestion").textContent=question.q;
  $("lessonChoices").innerHTML=question.choices.map((choice,i)=>'<button class="lesson-choice '+(answer===i?(i===question.correct?"correct":"incorrect"):"")+'" data-answer="'+i+'" '+(passed?"disabled":"")+'>'+String.fromCharCode(65+i)+". "+choice+'</button>').join("");
  $("lessonAnswer").textContent=answer===undefined?"Choose the best answer.":passed?"Correct. "+question.why:"Not quite. Correct answer: "+question.choices[question.correct]+". "+question.why;
  next.textContent=passed?(lessonIndex===lessons.length-1?"Start final quiz":"Next lesson"):"Answer correctly to continue";next.disabled=!passed;
  if(passed)lessonVisits.add(lessonIndex);
 }
 prev.disabled=lessonIndex===0;
}

const challengeSet=[{"prompt":"A company closes above resistance and then holds above the zone during a retest. What is the strongest interpretation?","choices":["Possible breakout confirmation","Guaranteed price increase","Automatic sell signal","Proof that volume will stay high"],"answer":0,"why":"A close above resistance followed by a successful retest adds evidence of a breakout, but it does not guarantee continuation."},{"prompt":"You buy 10 virtual shares at $40. Your planned exit is $37. What is the estimated price difference for the full position?","choices":["$3","$30","$37","$400"],"answer":1,"why":"The difference is $3 per share. Ten shares create an estimated $30 difference before fees or slippage."},{"prompt":"Price makes a lower high after a long rise. What is the most useful next step?","choices":["Assume the trend has ended","Check support and wait for more evidence","Immediately increase the position","Ignore the previous swing lows"],"answer":1,"why":"A lower high can warn of weakening momentum. Check whether the broader structure also changes."},{"prompt":"One stock represents 65% of your virtual portfolio. What risk does this create?","choices":["High company-specific exposure","Guaranteed higher returns","No added risk","Automatic diversification"],"answer":0,"why":"A large position makes the portfolio depend heavily on one company."},{"prompt":"Price briefly trades above resistance but closes back inside the range. What does this suggest?","choices":["A confirmed breakout","A possible false breakout","A guaranteed uptrend","A dividend payment"],"answer":1,"why":"A move above the level that fails to hold and closes back inside the range may be a false breakout."},{"prompt":"Price closes above resistance while volume is much higher than usual. What does that add?","choices":["More evidence of participation in the move","Proof the price cannot fall","A guarantee that the company is profitable","Evidence that the stock has no volatility"],"answer":0,"why":"Higher-than-usual volume can show more participation, but it cannot guarantee that the breakout will continue."}];;
const patterns=[
{label:"Double top",kind:"doubleTop",why:"Two similar peaks with a pullback between them form a double top."},
{label:"Double bottom",kind:"doubleBottom",why:"Two similar lows with a rebound between them form a double bottom."},
{label:"Head and shoulders",kind:"headShoulders",why:"Three peaks appear, with the central head higher than the two shoulders."},
{label:"Inverse head and shoulders",kind:"inverseHeadShoulders",why:"Three troughs appear, with the central head lower than the two outer shoulders."},
{label:"Ascending triangle",kind:"ascendingTriangle",why:"The upper boundary is relatively flat while the pullback lows rise."},
{label:"Descending triangle",kind:"descendingTriangle",why:"The lower boundary is relatively flat while the rally highs fall."},
{label:"Symmetrical triangle",kind:"symmetricalTriangle",why:"The highs fall and the lows rise, creating two converging boundaries."},
{label:"Bullish flag",kind:"bullFlag",why:"A sharp rise is followed by a short, slightly downward consolidation."},
{label:"Bearish flag",kind:"bearFlag",why:"A sharp decline is followed by a short, slightly upward consolidation."},
{label:"Bullish pennant",kind:"bullPennant",why:"A strong rise is followed by a compact, converging pause."},
{label:"Bearish pennant",kind:"bearPennant",why:"A sharp decline is followed by a compact, converging pause."},
{label:"Rising wedge",kind:"risingWedge",why:"Both boundaries rise but converge as the range narrows."},
{label:"Falling wedge",kind:"fallingWedge",why:"Both boundaries fall but converge as the range narrows."},
{label:"Rising channel",kind:"risingChannel",why:"Price swings between two roughly parallel upward-sloping boundaries."},
{label:"Falling channel",kind:"fallingChannel",why:"Price swings between two roughly parallel downward-sloping boundaries."},
{label:"Sideways range",kind:"sidewaysRange",why:"Price repeatedly moves between fairly horizontal upper and lower areas."}
];
function patternAnchors(kind){
 const map={
  doubleTop:[100,108,103,110,104,109,101,97,94],doubleBottom:[110,101,106,100,107,99,106,112,116],
  headShoulders:[100,108,103,115,104,109,101,106,98],inverseHeadShoulders:[110,101,106,94,105,100,110,104,116],
  ascendingTriangle:[96,104,99,104,101,104,103,104,101,108],descendingTriangle:[108,100,105,100,102,100,101,100,103,95],
  symmetricalTriangle:[100,110,92,108,94,106,96,104,98,102],bullFlag:[78,84,91,99,108,115,112,110,108,107,111,117],
  bearFlag:[122,116,108,99,91,84,87,89,91,92,88,82],bullPennant:[78,88,98,110,120,115,109,114,110,117],
  bearPennant:[122,112,102,91,80,85,91,86,90,82],risingWedge:[90,96,93,99,96,101,99,103,101,104],
  fallingWedge:[112,106,109,101,104,98,101,96,98,94],risingChannel:[92,101,96,105,100,109,104,113,108,117],
  fallingChannel:[118,109,114,105,110,101,106,97,102,93],sidewaysRange:[100,108,102,107,101,108,103,106,100,107]
 };
 return map[kind]||map.sidewaysRange;
}
function generatePatternSeries(kind){
 const anchors=patternAnchors(kind),data=[],pointsPerSegment=6;
 for(let i=0;i<anchors.length-1;i++){for(let j=0;j<pointsPerSegment;j++){const t=j/pointsPerSegment,base=anchors[i]+(anchors[i+1]-anchors[i])*t;data.push(base+normalNoise()*.24)}}
 data.push(anchors[anchors.length-1]);return data;
}
function newPattern(kind){
 const pattern=patterns.find(item=>item.kind===kind)||patterns[Math.floor(Math.random()*patterns.length)];
 patternLabel=pattern.label;patternAnswer=pattern.kind;patternData=generatePatternSeries(pattern.kind);drawPattern();return pattern;
}
function shuffleQuestion(question){
 const answers=question.choices.map((choice,index)=>({choice,correct:index===question.correct}));
 for(let i=answers.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[answers[i],answers[j]]=[answers[j],answers[i]]}
 return {...question,choices:answers.map(item=>item.choice),correct:answers.findIndex(item=>item.correct)};
}
function prepareLessonQuestion(index,forceNew=false){
 if(!forceNew&&lessonQuestions[index])return lessonQuestions[index];
 const lesson=lessons[index];let question;
 if(lesson.kind==="pattern"){
  const options=lesson.patternOptions||["sidewaysRange"],selectedKind=options[Math.floor(Math.random()*options.length)];
  const correctPattern=patterns.find(item=>item.kind===selectedKind)||patterns[0],distractors=patterns.filter(item=>item.kind!==selectedKind).sort(()=>Math.random()-.5).slice(0,3);
  question=shuffleQuestion({q:lesson.q||"Which chart pattern is shown?",choices:[correctPattern.label,...distractors.map(item=>item.label)],correct:0,why:correctPattern.why,visual:"pattern",patternKind:selectedKind,patternLabel:correctPattern.label,patternData:generatePatternSeries(selectedKind)});
 }else question=shuffleQuestion({...lesson});
 lessonQuestions[index]=question;return question;
}
function buildFinalQuiz(){
 const course=lessons.map((lesson,index)=>({...prepareLessonQuestion(index,true),source:index}));
 const scenarios=challengeSet.map((item,index)=>({...shuffleQuestion({q:item.prompt,choices:item.choices,correct:item.answer,why:item.why}),source:"scenario"+index}));
 const quiz=[...course,...scenarios];
 for(let i=quiz.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[quiz[i],quiz[j]]=[quiz[j],quiz[i]]}
 return quiz;
}
function drawPattern(){
 let cv=$("patternChart"),ctx=cv.getContext("2d"),w=cv.clientWidth||500,h=cv.clientHeight||118,dpr=window.devicePixelRatio||1;
 cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
 let lo=Math.min(...patternData),hi=Math.max(...patternData),pad=(hi-lo)*.15||1;ctx.clearRect(0,0,w,h);ctx.strokeStyle="#263447";
 for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(5,i*h/4);ctx.lineTo(w-5,i*h/4);ctx.stroke()}
 ctx.beginPath();patternData.forEach((value,i)=>{let x=8+i*(w-16)/(patternData.length-1),y=7+(hi+pad-value)/(hi-lo+2*pad)*(h-14);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});
 ctx.strokeStyle="#65a9ff";ctx.lineWidth=2;ctx.stroke();
}
function renderJournal(){$("journalCount").textContent=journal.length+" ENTRIES";$("journalList").innerHTML=journal.length?journal.slice(0,12).map(j=>'<div class="journal-entry"><div><strong>'+j.side.toUpperCase()+' '+j.ticker+' · '+j.shares+' shares</strong><small>'+j.time+' · DAY '+j.day+'</small></div><div class="journal-result '+(j.realized===null?"":j.realized>=0?"positive":"negative")+'">'+(j.realized===null?"OPENED":(j.realized>=0?"+":"")+money(j.realized))+'</div><p>'+escapeText(j.reason)+'</p></div>').join(""):'<div class="empty-state">Your trade reasons and results will appear here.</div>'}
function escapeText(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function updateRisk(){let c=company(selected),qty=Math.max(0,Math.floor(Number($("quantity").value)||0)),stop=Number($("riskStop").value),valid=Number.isFinite(stop)&&stop>0&&qty>0&&(side==="buy"?stop<c.price:stop>c.price),risk=valid?Math.abs(c.price-stop)*qty:0,exposure=qty*c.price/Math.max(1,portfolio())*100;let message=valid?'<strong>'+money(risk)+'</strong>Estimated loss at stop · '+pct(risk/Math.max(1,portfolio())*100)+' of portfolio<br>Order value '+money(qty*c.price)+' · Exposure '+pct(exposure):"Enter a valid stop level "+(side==="buy"?"below":"above")+" the current price to estimate risk."; $("riskEstimate").innerHTML=message;$("riskPanelResult").innerHTML=valid?'<span>ESTIMATED LOSS AT STOP</span><strong class="'+(risk/Math.max(1,portfolio())>.05?"negative":"")+'">'+money(risk)+'</strong><span>'+qty+' shares · '+money(Math.abs(c.price-stop))+' risk per share</span><br><span>Portfolio impact: '+pct(risk/Math.max(1,portfolio())*100)+'</span>':"Set a valid stop price in the order panel. The estimate updates with your share quantity and selected company."}
function renderLeaderboard(){
 const players=onlineMode?leaderboardCache.map(p=>({
  name:p.username,value:Number(p.portfolio_value||10000),
  mine:Boolean(currentAuthUser&&String(p.username).toLowerCase()===playerUsername.toLowerCase())
 })):Object.values(localProfiles).map(profile=>({
  name:profile.username,value:Number(profile.portfolioValue??10000),
  mine:profile.username.toLowerCase()===playerUsername.toLowerCase()
 }));
 players.sort((a,b)=>b.value-a.value);
 $("leaderboardList").innerHTML=players.slice(0,100).map((p,i)=>'<div class="leaderboard-row"><span class="leaderboard-rank">#'+(i+1)+'</span><div><div class="leaderboard-name">'+escapeText(p.name)+(p.mine?" (YOU)":"")+'</div><div class="leaderboard-sub">'+money(p.value)+' portfolio value</div></div><span class="leaderboard-return '+(p.value>=10000?"positive":"negative")+'">'+pct((p.value/10000-1)*100)+'</span></div>').join("")||'<div class="empty-state">The shared leaderboard will appear when players join.</div>';
}
async function refreshOnlineLeaderboard(){
 if(!onlineMode||!supabaseClient)return;
 const {data,error}=await supabaseClient.rpc("get_leaderboard");
 if(error){showToast("Leaderboard update failed: "+error.message);return}
 leaderboardCache=data||[];renderLeaderboard();
}
function easternClock(){
 return new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).format(new Date());
}
function updateAccountHeader(username){
 const area=$("accountHeader");if(!area)return;
 $("accountHeaderName").textContent=username?"SIGNED IN AS "+username:"";
 area.classList.toggle("hidden",!username);
}
function showOnlineAccount(message,title="Create your account"){
 document.body.classList.add("account-gate-active");
 accountMode="signup";
 $("accountTitle").textContent=title;
 $("accountDescription").textContent="Create an account or sign in to load your MarketSim portfolio.";
 $("accountStatus").textContent=message;
 $("accountModal").classList.remove("hidden");
 ["accountPassword","accountUsername","accountPasswordLabel","accountUsernameLabel"].forEach(id=>$(id).classList.remove("hidden"));
 $("accountUsername").required=true;$("accountUsername").readOnly=false;$("accountUsername").value="";
 $("accountPassword").value="";
 $("finishProfileBtn").classList.add("hidden");$("joinMarketBtn").classList.remove("hidden");
 $("joinMarketBtn").disabled=false;$("joinMarketBtn").textContent="Create account";
 $("signInBtn").textContent="Already have an account? Sign in";$("signInBtn").classList.remove("hidden");
 $("accountPassword").setAttribute("autocomplete","new-password");updateAccountHeader("");
}
function showFinishProfile(user,message){
 document.body.classList.add("account-gate-active");
 pendingOnlineUser=user;
 $("accountTitle").textContent="Choose your MarketSim username";
 $("accountDescription").textContent="Choose a unique username to finish creating your player profile.";
 $("accountStatus").textContent=message||"Usernames are shared globally. Once claimed, a username cannot be reused.";
 ["accountPassword","accountPasswordLabel"].forEach(id=>$(id).classList.add("hidden"));
 $("accountUsernameLabel").classList.remove("hidden");$("accountUsername").value="";$("accountUsername").required=true;$("accountUsername").classList.remove("hidden");
 $("joinMarketBtn").classList.add("hidden");$("signInBtn").classList.add("hidden");$("finishProfileBtn").classList.remove("hidden");
 $("accountModal").classList.remove("hidden");
}
async function createOnlineAccount(event){
 event.preventDefault();
 if(!supabaseClient){$("accountStatus").textContent="The account service is unavailable. Reload and try again.";return;}
 if(accountMode==="signin"){await signInOnline();return;}
 const username=$("accountUsername").value.trim(),password=$("accountPassword").value,email=username.toLowerCase()+"@marketsim.invalid";
 if(!/^[A-Za-z0-9_]{3,16}$/.test(username)){$("accountStatus").textContent="Use 3 to 16 letters, numbers, or underscores for your username.";return;}
 if(password.length<8){$("accountStatus").textContent="Use a password with at least 8 characters.";return;}
 const submit=$("joinMarketBtn");submit.disabled=true;submit.textContent="Creating account...";
 $("accountStatus").textContent="Creating your account...";
 try{
  const {data,error}=await supabaseClient.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin+window.location.pathname,data:{marketsim_username:username}}});
  if(error){$("accountStatus").textContent=error.message;return;}
  let session=data.session;
  if(!session){const sessionCheck=await supabaseClient.auth.getSession();session=sessionCheck.data?.session||null;}
  if(session?.user){await finishOnlineLogin(session.user,username);}
  else{$("accountStatus").textContent="Account created, but automatic sign-in is blocked because email confirmation is enabled in Supabase. Turn off Confirm email in Authentication settings, then create the account again."}
 }catch(error){$("accountStatus").textContent="Signup failed: "+(error?.message||"Unexpected connection error. Please try again.");}
 finally{submit.disabled=false;if(accountMode==="signup")submit.textContent="Create account";}
}
async function signInOnline(){
 if(!supabaseClient){$("accountStatus").textContent="The account service is unavailable. Reload and try again.";return;}
 const username=$("accountUsername").value.trim(),email=username.toLowerCase()+"@marketsim.invalid",password=$("accountPassword").value;
 if(!/^[A-Za-z0-9_]{3,16}$/.test(username)||!password){$("accountStatus").textContent="Enter your username and password.";return;}
 const submit=$("joinMarketBtn");submit.disabled=true;submit.textContent="Signing in...";
 $("accountStatus").textContent="Checking your account...";
 try{
  const {data,error}=await supabaseClient.auth.signInWithPassword({email,password});
  if(error){$("accountStatus").textContent=error.message;return;}
  await finishOnlineLogin(data.user,data.user.user_metadata?.marketsim_username||"");
 }catch(error){$("accountStatus").textContent="Sign-in failed: "+(error?.message||"Unexpected connection error. Please try again.");}
 finally{submit.disabled=false;if(accountMode==="signin")submit.textContent="Sign in";}
}
function toggleAccountMode(){
 accountMode=accountMode==="signup"?"signin":"signup";
 $("accountTitle").textContent=accountMode==="signin"?"Sign in to MarketSim":"Create your account";
 $("accountUsername").classList.remove("hidden");$("accountUsernameLabel").classList.remove("hidden");
 $("accountUsername").required=true;
 $("accountDescription").textContent=accountMode==="signin"?"Enter your username and password.":"Choose a username and password.";
 $("joinMarketBtn").textContent=accountMode==="signin"?"Sign in":"Create account";
 $("signInBtn").textContent=accountMode==="signin"?"Need an account? Sign up":"Already have an account? Sign in";
 $("accountStatus").textContent=accountMode==="signin"?"Your session will stay saved on this browser after you sign in." :"Choose a unique username and password.";
 $("accountPassword").setAttribute("autocomplete",accountMode==="signin"?"current-password":"new-password");
}
async function finishPendingProfile(){
 if(!pendingOnlineUser)return;
 const username=$("accountUsername").value.trim();
 if(!/^[A-Za-z0-9_]{3,16}$/.test(username)){$("accountStatus").textContent="Use 3 to 16 letters, numbers, or underscores.";return;}
 await finishOnlineLogin(pendingOnlineUser,username);
}
async function finishOnlineLogin(user,requestedUsername){
 currentAuthUser=user;pendingOnlineUser=user;
 let {data:profile,error:profileError}=await supabaseClient.from("player_profiles").select("*").eq("user_id",user.id).maybeSingle();
 if(profileError){showOnlineAccount("Could not load your player profile: "+profileError.message,"Account setup");return;}
 if(!profile){
  requestedUsername=requestedUsername||user.user_metadata?.marketsim_username||"";
  if(!requestedUsername){showFinishProfile(user);return;}
  const {data:registered,error:registerError}=await supabaseClient.rpc("register_player",{p_username:requestedUsername});
  if(registerError){showFinishProfile(user,registerError.message);return;}
  profile={user_id:user.id,username:registered.username,cash:registered.cash};
 }
 const [holdingResult,stockResult,stateResult,tradeResult]=await Promise.all([
  supabaseClient.from("player_holdings").select("*").eq("user_id",user.id),
  supabaseClient.from("market_stocks").select("*"),
  supabaseClient.from("market_state").select("*").eq("id",true).single(),
  supabaseClient.from("market_trades").select("*").eq("user_id",user.id).order("executed_at",{ascending:false}).limit(150)
 ]);
 for(const result of [holdingResult,stockResult,stateResult,tradeResult]){
  if(result.error){showOnlineAccount("Could not load MarketSim data: "+result.error.message,"Connection problem");return;}
 }
 onlineMode=true;playerUsername=profile.username;cash=Number(profile.cash);initialCash=10000;
 holdings=Object.fromEntries((holdingResult.data||[]).map(h=>[h.ticker,{shares:Number(h.shares),cost:Number(h.average_cost)}]));
 const stockMap=new Map((stockResult.data||[]).map(s=>[s.ticker,s]));
 companies=seed.map(stock=>{
  const row=stockMap.get(stock.ticker),item={...stock};
  if(row){
   item.price=Number(row.price);item.dayOpen=Number(row.day_open);item.dayStart=Number(row.day_open);
   item.dayHigh=Number(row.day_high);item.dayLow=Number(row.day_low);
  }
  makeRandomHistory(item);return item;
 });
 const activeMarketDay=Number(stateResult.data.day_number||1),activeMarketDate=String(stateResult.data.market_date||"");
 history=(tradeResult.data||[]).map(t=>{
  const stamp=new Date(t.executed_at),parts=new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(stamp),part=type=>parts.find(p=>p.type===type)?.value||"00";
  const tradeDate=part("year")+"-"+part("month")+"-"+part("day"),elapsed=(Number(part("hour"))*3600+Number(part("minute"))*60+Number(part("second")))-(9*3600+30*60);
  const time=part("hour")+":"+part("minute")+":"+part("second"),date=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",month:"short",day:"numeric"}).format(stamp);
  const sameSession=tradeDate===activeMarketDate&&elapsed>=0&&elapsed<=DAY_SECONDS;
  return {side:t.side,ticker:t.ticker,shares:Number(t.shares),total:Number(t.total),price:Number(t.execution_price),reason:"Online trade",time,dayLabel:date,day:sameSession?activeMarketDay:Math.max(1,activeMarketDay-1),absoluteSecond:sameSession?(activeMarketDay-1)*DAY_SECONDS+elapsed:null,marketDate:tradeDate,realized:t.realized_pl===null?null:Number(t.realized_pl)};
 });
 journal=history.map(t=>({...t}));
 localProfiles={};keepSavedLeaderboardValue=false;stats=freshStats();firstSector="";
 const learningKey="marketsim_learning_"+user.id;
 try{
  const saved=JSON.parse(localStorage.getItem(learningKey)||"{}");
  if(saved&&typeof saved==="object"){
   stats=saved.stats||stats;firstSector=saved.firstSector||"";
   lessonIndex=Math.min(lessons.length-1,Math.max(0,Number(saved.lessonIndex)||0));
   lessonPhase=["study","quiz","final"].includes(saved.lessonPhase)?saved.lessonPhase:"study";
   lessonVisits=new Set(saved.lessonVisits||[]);completedQuests=new Set(saved.completedQuests||[]);lessonAnswers=saved.lessonAnswers||{};
   lessonQuestions=saved.lessonQuestions||{};finalQuiz=saved.finalQuiz||[];
   finalQuizIndex=Math.min(Math.max(0,Number(saved.finalQuizIndex)||0),Math.max(0,finalQuiz.length-1));
   finalQuizAnswer=saved.finalQuizAnswer??null;finalQuizResults=saved.finalQuizResults||[];
   finalQuizComplete=Boolean(saved.finalQuizComplete);selected=saved.selected||"AAPL";
   journal=saved.journal||journal;
  }
 }catch(error){}
 day=Math.max(1,Number(stateResult.data.day_number)||1);
 marketOpen=Boolean(stateResult.data.is_open);
 tick=0;
 // Use the exchange clock for display. Server state controls whether trading is allowed.
 side="buy";interval="1s";chartType="line";pausedForFeedback=false;
 dayStartValue=portfolio();dayStartCash=cash;dayStartHistory=history.length;
 $("quantity").value=5;$("accountModal").classList.add("hidden");document.body.classList.remove("account-gate-active");updateAccountHeader(profile.username);
 if(timer)clearInterval(timer);
 renderAll();renderTools();
 await applyOnlineMarketState(stateResult.data);
 await refreshOnlineLeaderboard();
 if(marketChannel)supabaseClient.removeChannel(marketChannel);
 marketChannel=supabaseClient.channel("marketsim-market-state")
  .on("postgres_changes",{event:"UPDATE",schema:"public",table:"market_state",filter:"id=eq.true"},payload=>applyOnlineMarketState(payload.new))
  .subscribe();
 if(onlineRefreshTimer)clearInterval(onlineRefreshTimer);
 onlineRefreshTimer=setInterval(refreshOnlineMarket,15000);if(onlinePriceTimer)clearInterval(onlinePriceTimer);onlinePriceTimer=setInterval(refreshOnlinePrices,1000);
 window.addEventListener("beforeunload",savePlayerProgress);
 showToast("Connected. Welcome to MarketSim, "+playerUsername+".");
}
function easternSessionUtc(date,time){
 const [year,month,day]=String(date).split("-").map(Number);
 const [hour,minute,second]=String(time||"00:00:00").split(":").map(Number);
 const utcGuess=Date.UTC(year,month-1,day,hour||0,minute||0,second||0);
 const parts=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",timeZoneName:"shortOffset"}).formatToParts(new Date(utcGuess));
 const label=parts.find(p=>p.type==="timeZoneName")?.value||"GMT-5";
 const match=label.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
 const offset=match?(match[1]==="-"?-1:1)*(Number(match[2])*60+Number(match[3]||0)):-300;
 return new Date(utcGuess-offset*60000).toISOString();
}
async function maybeShowOnlineDailyReport(state){
 if(!onlineMode||!currentAuthUser||marketOpen||!state?.market_date)return;
 const reportDate=String(state.market_date);
 if(onlineDailyReportChecked===reportDate)return;
 onlineDailyReportChecked=reportDate;
 const seenKey="marketsim_daily_report_seen_"+currentAuthUser.id;
 try{if(localStorage.getItem(seenKey)===reportDate)return;}catch(error){}
 const start=easternSessionUtc(reportDate,state.session_open);
 const end=easternSessionUtc(reportDate,state.session_close);
 const {data:trades,error}=await supabaseClient.from("market_trades").select("ticker,side,shares,total,executed_at")
  .eq("user_id",currentAuthUser.id).gte("executed_at",start).lte("executed_at",end).order("executed_at",{ascending:true});
 if(error){onlineDailyReportChecked="";return;}
 if(!trades?.length)return;
 const openingCash=cash+trades.reduce((sum,t)=>sum+(t.side==="buy"?1:-1)*Number(t.total),0);
 const openingShares=Object.fromEntries(Object.entries(holdings).map(([ticker,h])=>[ticker,Number(h.shares)]));
 trades.forEach(t=>{openingShares[t.ticker]=(openingShares[t.ticker]||0)+(t.side==="buy"?-1:1)*Number(t.shares);});
 const openingPortfolio=openingCash+Object.entries(openingShares).reduce((sum,[ticker,shares])=>{
  const stock=company(ticker);return sum+Math.max(0,shares)*(stock?.dayOpen||stock?.price||0);
 },0);
 renderDailyReport(trades.length,openingPortfolio,reportDate);
 try{localStorage.setItem(seenKey,reportDate);}catch(error){}
}
async function applyOnlineMarketState(state,stockRows=null){
 if(!onlineMode||!state)return;
 day=Math.max(1,Number(state.day_number)||1);marketOpen=Boolean(state.is_open);
 const snapshot=state.snapshot||{};
 let hasSnapshot=Object.keys(snapshot).length>0;
 let rows=[];
 if(Array.isArray(stockRows)){
  rows=stockRows;
 }else if(hasSnapshot){
  rows=Object.entries(snapshot).map(([ticker,v])=>({ticker,...v}));
 }else{
  const {data,error}=await supabaseClient.from("market_stocks").select("*");
  if(error)return;
  rows=(data||[]).map(r=>({ticker:r.ticker,price:r.price,previousPrice:r.previous_price,dayOpen:r.day_open,dayHigh:r.day_high,dayLow:r.day_low,volume:r.volume}));
 }
 const now=new Date();
 const parts=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(now);
 const part=type=>Number(parts.find(p=>p.type===type)?.value||0);
 tick=Math.max(0,Math.min(DAY_SECONDS,(part("hour")*3600+part("minute")*60+part("second"))-(9*3600+30*60)));
 rows.forEach(r=>{
  const c=company(r.ticker);if(!c)return;
  const old=c.price;c.price=Number(r.price)||c.price;
  c.dayOpen=Number(r.dayOpen)||c.dayOpen;c.dayStart=c.dayOpen;
  c.dayHigh=Number(r.dayHigh)||c.price;c.dayLow=Number(r.dayLow)||c.price;
  if(old!==c.price){
   c.history.push(c.price);if(c.history.length>1200)c.history.shift();
   const wickRange=Math.max(old,c.price)*c.vol*(.10+Math.random()*.04);c.candles.push({open:old,high:Math.max(old,c.price)+wickRange,low:Math.max(.01,Math.min(old,c.price)-wickRange),close:c.price,second:(day-1)*DAY_SECONDS+tick,volume:Number(r.volume)||1000});
   if(c.candles.length>30000)c.candles.shift();
  }
 });

 renderMetrics();renderStocks();renderSelected();renderHoldings();renderHistory();
 if(!marketOpen)await maybeShowOnlineDailyReport(state);
}
async function refreshOnlineMarket(){
 if(!onlineMode||!supabaseClient)return;
 const {data,error}=await supabaseClient.from("market_state").select("*").eq("id",true).single();
 if(!error)await applyOnlineMarketState(data);
}
async function refreshOnlinePrices(){
 if(!onlineMode||!supabaseClient||onlinePriceRefreshBusy)return;
 onlinePriceRefreshBusy=true;
 try{
  const {data,error}=await supabaseClient.from("market_stocks").select("ticker,price,previous_price,day_open,day_high,day_low,volume");
  if(error||!Array.isArray(data))return;
  await applyOnlineMarketState({day_number:day,is_open:marketOpen},data.map(r=>({
   ticker:r.ticker,price:r.price,previousPrice:r.previous_price,dayOpen:r.day_open,
   dayHigh:r.day_high,dayLow:r.day_low,volume:r.volume
  })));
 }finally{onlinePriceRefreshBusy=false;}
}
async function refreshOnlinePlayer(){
 if(!onlineMode||!currentAuthUser)return;
 const {data:profile,error}=await supabaseClient.from("player_profiles").select("cash,username").eq("user_id",currentAuthUser.id).single();
 if(error){showToast("Could not refresh your balance: "+error.message);return;}
 cash=Number(profile.cash);
 const {data:rows}=await supabaseClient.from("player_holdings").select("*").eq("user_id",currentAuthUser.id);
 holdings=Object.fromEntries((rows||[]).map(h=>[h.ticker,{shares:Number(h.shares),cost:Number(h.average_cost)}]));
}
async function placeOnlineTrade(){
 if(!marketOpen){showToast("The market is closed. Check the exchange clock.");return;}
 const c=company(selected),qty=Math.floor(Number($("quantity").value)||0);
 if(!c||qty<1)return;
 const total=qty*c.price;
 if(side==="buy"&&total>cash){showToast("This order costs "+money(total)+", but you only have "+money(cash)+" available.");return;}
 if(side==="sell"&&qty>(holdings[selected]?.shares||0)){showToast("You do not own enough shares.");return;}
 const beforeValue=portfolio(),beforeShares=holdings[selected]?.shares||0,averageCostBefore=holdings[selected]?.cost||c.price;
 const recent=c.history.slice(-120),trendStart=recent[Math.max(0,recent.length-31)]||c.price;
 const trend=(c.price/trendStart-1)*100,priorLow=Math.min(...recent),priorHigh=Math.max(...recent);
 const rangePosition=priorHigh===priorLow?0.5:(c.price-priorLow)/(priorHigh-priorLow);
 const exposure=total/Math.max(1,beforeValue)*100;
 const {data,error}=await supabaseClient.rpc("place_market_trade",{p_ticker:selected,p_side:side,p_shares:qty});
 if(error){showToast(error.message);return;}
 await refreshOnlinePlayer();
 await refreshOnlineMarket();
 const rec={side,ticker:selected,shares:qty,total:Number(data.total),price:Number(data.execution_price),reason:"Online trade",time:easternClock(),dayLabel:"DAY "+day,day,absoluteSecond:(day-1)*DAY_SECONDS+tick,realized:side==="sell"?Number(data.realized_pl):null,costBasis:side==="sell"?averageCostBefore*qty:null,averageCost:averageCostBefore,exposure,trend,rangePosition,priorLow,priorHigh};
 history.unshift(rec);journal.unshift({...rec});
 renderAll();await refreshOnlineLeaderboard();savePlayerProgress();
 showTradeFeedback(rec,{trend,priorLow,priorHigh,rangePosition,exposure,realized:rec.realized,costBasis:rec.costBasis,averageCostBefore,beforeShares,volatility:c.vol});
}
async function signOutOnline(){
 const button=$("logoutBtn");if(button){button.disabled=true;button.textContent="Logging out...";}
 savePlayerProgress();
 try{
  const {error}=await supabaseClient.auth.signOut({scope:"local"});
  if(error)throw error;
  onlineMode=false;currentAuthUser=null;pendingOnlineUser=null;if(onlinePriceTimer)clearInterval(onlinePriceTimer);onlinePriceTimer=null;updateAccountHeader("");
  window.location.reload();
 }catch(error){if(button){button.disabled=false;button.textContent="Log out";}showToast("Could not log out: "+(error?.message||"Please try again."));}
}
async function startOnlinePlayer(){
 if(!supabaseClient){
  showOnlineAccount("The Supabase connection is not configured. Reload after the backend configuration is fixed.","Connection problem");return;
 }
 const {data,error}=await supabaseClient.auth.getSession();
 if(error){showOnlineAccount("Could not check your account session: "+error.message);return;}
 if(data.session?.user){
  const user=data.session.user;
  const {data:profile,error:profileError}=await supabaseClient.from("player_profiles").select("user_id").eq("user_id",user.id).maybeSingle();
  if(profileError){showOnlineAccount(profileError.message,"Connection problem");return;}
  if(profile){await finishOnlineLogin(user,"");return;}
  const pendingName=user.user_metadata?.marketsim_username||"";
  if(pendingName){await finishOnlineLogin(user,pendingName);return;}
  showFinishProfile(user,"Your account is signed in. Choose a unique username to finish setup.");return;
 }
 showOnlineAccount("Create an account with a username and password, or sign in to an existing account.");
}

function readLocalProfiles(){
 try{const value=JSON.parse(localStorage.getItem(LOCAL_PROFILES_KEY)||"{}");return value&&typeof value==="object"?value:{}}
 catch(error){return {}}
}
function savePlayerProgress(){
 if(onlineMode&&currentAuthUser&&companies.length){
  const learning={journal:journal.slice(0,150),stats:{...stats},firstSector,lessonIndex,lessonPhase,
   lessonVisits:[...lessonVisits],completedQuests:[...completedQuests],lessonAnswers,lessonQuestions,finalQuiz,finalQuizIndex,
   finalQuizAnswer,finalQuizResults,finalQuizComplete,selected};
  try{localStorage.setItem("marketsim_learning_"+currentAuthUser.id,JSON.stringify(learning))}catch(error){}
  return;
 }
 if(!playerUsername||!companies.length)return;
 const key=playerUsername.toLowerCase();
 const currentPortfolioSnapshot=keepSavedLeaderboardValue&&localProfiles[key]&&localProfiles[key].portfolioValue!==undefined?Number(localProfiles[key].portfolioValue):portfolio();
 localProfiles={[key]:{
  username:playerUsername,cash:Number(cash),holdings:JSON.parse(JSON.stringify(holdings)),
  history:history.slice(0,150),journal:journal.slice(0,150),stats:{...stats},firstSector,
  lessonIndex,lessonPhase,lessonVisits:[...lessonVisits],completedQuests:[...completedQuests],lessonAnswers:{...lessonAnswers},
  lessonQuestions:JSON.parse(JSON.stringify(lessonQuestions)),finalQuiz:JSON.parse(JSON.stringify(finalQuiz)),
  finalQuizIndex,finalQuizAnswer,finalQuizResults:[...finalQuizResults],finalQuizComplete,
  selected,portfolioValue:currentPortfolioSnapshot,updatedAt:Date.now()
 }};
 try{
  localStorage.setItem(LOCAL_PROFILES_KEY,JSON.stringify(localProfiles));
  localStorage.setItem(LAST_USERNAME_KEY,playerUsername);
  localStorage.setItem(LOCKED_ACCOUNT_KEY,playerUsername);
 }catch(error){showToast("Browser storage is unavailable. Your latest progress may not be saved.")}
}
function restorePlayerProfile(username,saved){
 const key=username.toLowerCase();
 playerUsername=saved?.username||username;
 keepSavedLeaderboardValue=Boolean(saved);
 if(saved){
  cash=Number(saved.cash)||0;holdings=saved.holdings||{};history=saved.history||[];journal=saved.journal||[];
  stats=saved.stats||freshStats();firstSector=saved.firstSector||"";
  lessonIndex=Math.min(lessons.length-1,Math.max(0,Number(saved.lessonIndex)||0));
  lessonPhase=["study","quiz","final"].includes(saved.lessonPhase)?saved.lessonPhase:"study";
  lessonVisits=new Set(saved.lessonVisits||[]);completedQuests=new Set(saved.completedQuests||[]);lessonAnswers=saved.lessonAnswers||{};
  lessonQuestions=saved.lessonQuestions||{};finalQuiz=saved.finalQuiz||[];
  finalQuizIndex=Math.min(Math.max(0,Number(saved.finalQuizIndex)||0),Math.max(0,finalQuiz.length-1));
  finalQuizAnswer=saved.finalQuizAnswer??null;finalQuizResults=saved.finalQuizResults||[];
  finalQuizComplete=Boolean(saved.finalQuizComplete);selected=saved.selected||"AAPL";
 }else{
  cash=10000;holdings={};history=[];journal=[];stats=freshStats();firstSector="";
  lessonIndex=0;lessonPhase="study";lessonVisits=new Set();completedQuests=new Set();lessonAnswers={};lessonQuestions={};
  finalQuiz=[];finalQuizIndex=0;finalQuizAnswer=null;finalQuizResults=[];finalQuizComplete=false;selected="AAPL";
 }
 localProfiles=saved?{[key]:saved}:{};
 try{
  localStorage.setItem(LOCKED_ACCOUNT_KEY,playerUsername);
  localStorage.setItem(LAST_USERNAME_KEY,playerUsername);
  localStorage.setItem(LOCAL_PROFILES_KEY,JSON.stringify(localProfiles));
 }catch(error){}
 $("accountModal").classList.add("hidden");
 initializeMarket();savePlayerProgress();renderLeaderboard();
 showToast(saved?"Welcome back, "+playerUsername+".":"Your account is ready.");
}
function startLocalPlayer(){
 localProfiles=readLocalProfiles();
 let locked="",previous="";
 try{
  locked=localStorage.getItem(LOCKED_ACCOUNT_KEY)||"";
  previous=localStorage.getItem(LAST_USERNAME_KEY)||"";
 }catch(error){}
 const preferred=(locked||previous).toLowerCase();
 let saved=preferred?localProfiles[preferred]:null;
 if(!saved&&!locked){
  const candidates=Object.entries(localProfiles).filter(([,profile])=>profile&&profile.username);
  candidates.sort((a,b)=>Number(b[1].updatedAt||0)-Number(a[1].updatedAt||0));
  if(candidates.length)saved=candidates[0][1];
 }
 if(saved){
  restorePlayerProfile(saved.username||locked||previous,saved);
 }else{
  $("accountTitle").textContent=locked?"Restore your account":"Choose your username";
  $("accountDescription").textContent=locked?"This browser is assigned to "+locked+". Enter that username to restore your profile.":"Create your account. This browser can only use one username.";
  $("accountUsername").value=locked||"";
  $("accountUsername").readOnly=Boolean(locked);
  $("accountStatus").textContent=locked?"This username is locked to this browser.":"Your username and progress will stay linked to this browser.";
  $("accountForm").classList.remove("hidden");$("accountModal").classList.remove("hidden");
 }
}
function loadLocalPlayer(event){
 event.preventDefault();
 const username=$("accountUsername").value.trim(),key=username.toLowerCase();
 if(!/^[A-Za-z0-9_]{3,16}$/.test(username)){
  $("accountStatus").textContent="Use 3 to 16 letters, numbers, or underscores.";return;
 }
 let locked="";
 try{locked=localStorage.getItem(LOCKED_ACCOUNT_KEY)||""}catch(error){}
 if(locked&&username.toLowerCase()!==locked.toLowerCase()){
  $("accountStatus").textContent="This browser is already locked to "+locked+".";return;
 }
 const saved=readLocalProfiles()[key];
 if(locked&&!saved){
  $("accountStatus").textContent="The saved profile for "+locked+" is missing. This browser cannot create a different account.";
  return;
 }
 restorePlayerProfile(username,saved||null);
}
function renderTools(){renderJournal();updateRisk();renderLeaderboard()}

function renderAll(){renderMetrics();renderStocks();renderSelected();renderHoldings();renderHistory();renderProfitability();renderQuests();renderLesson();renderJournal();updateRisk();renderLeaderboard()}
function selectStock(t){if(!company(t))return;selected=t;stats.inspectViewed=true;if(firstSector&&company(t).sector!==firstSector)stats.sectorViewed=true;renderAll()}
function setSide(s){side=s;document.querySelectorAll(".trade-side").forEach(b=>b.classList.toggle("active",b.dataset.side===s));renderSelected();updateRisk()}
function trade(){if(onlineMode){placeOnlineTrade();return;}if(!marketOpen||pausedForFeedback)return;let c=company(selected),qty=Math.floor(Number($("quantity").value)||0);if(qty<1)return;let total=qty*c.price;if(side==="buy"&&total>cash){showToast("This order costs "+money(total)+", but you only have "+money(cash)+" available. Reduce the share quantity.");return}if(side==="sell"&&qty>(holdings[selected]?.shares||0)){showToast("You own "+(holdings[selected]?.shares||0)+" "+selected+" shares. Reduce the sell quantity.");return}
let beforeValue=portfolio(),beforeShares=holdings[selected]?.shares||0,averageCostBefore=holdings[selected]?.cost||c.price,recent=c.history.slice(-120),trendStart=recent[Math.max(0,recent.length-31)]||c.price,trend=(c.price/trendStart-1)*100,volatility=c.vol,priorLow=Math.min(...recent),priorHigh=Math.max(...recent),rangePosition=priorHigh===priorLow?0.5:(c.price-priorLow)/(priorHigh-priorLow),exposure=total/Math.max(1,beforeValue)*100,realized=null,costBasis=null;
if(side==="buy"){let old=holdings[selected]||{shares:0,cost:0},n=old.shares+qty;holdings[selected]={shares:n,cost:(old.shares*old.cost+total)/n};cash-=total;if(!firstSector)firstSector=c.sector;if(exposure<=10)stats.sizedBuy=true;if(trend>0.03)stats.boughtWithUptrend=true}
else{let h=holdings[selected];costBasis=averageCostBefore*qty;realized=(c.price-averageCostBefore)*qty;cash+=total;h.shares-=qty;if(h.shares>0)stats.partialSale=true;else delete holdings[selected];if(realized>0)stats.profitableSale=true}
const executionPrice=c.price;
const tradeImpact=Math.min(.00035,.000025*Math.sqrt(qty)*Math.sqrt(1000/Math.max(c.cap,1)));
const priceBeforeImpact=c.price;
c.price=Math.max(.75,priceBeforeImpact*(1+(side==="buy"?tradeImpact:-tradeImpact)));
c.dayHigh=Math.max(c.dayHigh,c.price);c.dayLow=Math.min(c.dayLow,c.price);
c.history.push(c.price);if(c.history.length>1200)c.history.shift();
c.candles.push({open:priceBeforeImpact,high:Math.max(priceBeforeImpact,c.price),low:Math.min(priceBeforeImpact,c.price),close:c.price,second:(day-1)*DAY_SECONDS+tick,volume:Math.max(1000,qty*100)});
if(c.candles.length>30000)c.candles.shift();
let reason=$("tradeReason").value.trim()||"No reason recorded.";let rec={side,ticker:selected,shares:qty,total,price:executionPrice,reason,time:clockTime(),dayLabel:"DAY "+day,day:day,absoluteSecond:(day-1)*DAY_SECONDS+tick,realized:realized,costBasis:costBasis,averageCost:averageCostBefore,exposure:exposure,trend:trend,rangePosition:rangePosition,priorLow:priorLow,priorHigh:priorHigh};history.unshift(rec);journal.unshift({side,ticker:selected,shares:qty,price:c.price,total,reason,time:rec.time,day:day,realized,costBasis});$("tradeReason").value="";keepSavedLeaderboardValue=false;renderAll();savePlayerProgress();pausedForFeedback=true;if(timer)clearInterval(timer);showTradeFeedback(rec,{trend:trend,priorLow:priorLow,priorHigh:priorHigh,rangePosition:rangePosition,exposure:exposure,realized:realized,costBasis:costBasis,averageCostBefore:averageCostBefore,beforeShares:beforeShares,volatility:volatility});}

function showTradeFeedback(t,m){let buy=t.side==="buy",sections=[],timing="",pattern="",sizing="",outcome="",next="",rangeRisk="";
if(buy){if(m.rangePosition>0.8)timing="Late-entry risk. Your buy is in the top 20% of the last 120 simulated seconds, near the recent high of "+money(m.priorHigh)+". You may be buying after much of this short move has already happened. A more patient setup is a pullback that holds above support, or a breakout that stays above resistance after the first move.";
else if(m.rangePosition<0.25)timing="Early-entry area. Your buy is in the bottom 25% of the recent range, near "+money(m.priorLow)+". A low price alone is not a buy signal. Look for a higher low or a move above a recent minor high to confirm buyers are returning.";
else timing="Mid-range entry. Your buy sits between the recent low "+money(m.priorLow)+" and high "+money(m.priorHigh)+". This is not an obvious support or breakout entry. Consider waiting for price to approach a clear zone and show a reaction.";
pattern=m.trend>0.03?"The last 30 seconds show positive momentum of "+pct(m.trend)+". That supports an upward short-term reading, but it does not prove the move will continue.":m.trend< -0.03?"The last 30 seconds show negative momentum of "+pct(Math.abs(m.trend))+". Buying against that move is an early reversal attempt. Look for a higher low and a break above the latest minor high before assuming the trend changed.":"The last 30 seconds are relatively flat ("+pct(m.trend)+"). There is no strong directional signal. A breakout or rejection at support/resistance would provide more information.";
sizing="This order uses "+pct(m.exposure)+" of your portfolio ("+money(t.total)+"). A 5% practice position would be about "+Math.floor(portfolio()*0.05/t.price)+" shares at this price. "+(m.exposure>10?"Your order is above the simulator's 10% learning threshold. Consider reducing exposure.":"Your order is within the 10% learning threshold. Still decide in advance how much of this position you are willing to risk.");
outcome="A buy does not create realized profit immediately. Your shares are currently valued at the same simulated price you paid. Your average cost for "+t.ticker+" is now "+money(holdings[t.ticker].cost)+". Future price movement determines the unrealized result.";let upside=Math.max(0,m.priorHigh-t.price),downside=Math.max(0,t.price-m.priorLow);rangeRisk="Recent-range upside to the prior high: "+money(upside)+" per share ("+pct(upside/t.price*100)+"). Recent-range downside to the prior low: "+money(downside)+" per share ("+pct(downside/t.price*100)+"). This compares recent prices, not a forecast. "+(downside>0?"The upside-to-downside ratio is about "+(upside/downside).toFixed(2)+":1.":"There was no meaningful downside distance inside this short sample.");
next="Before your next buy, write down the trend, the support or resistance zone, the price that would invalidate your idea, and your share quantity. Avoid increasing a position just because its price falls.";
}else{let pnlPct=m.costBasis?m.realized/m.costBasis*100:0;outcome="You sold "+t.shares+" shares for "+money(t.total)+". Their estimated cost basis was "+money(m.costBasis)+". Realized result: "+(m.realized>=0?"profit of ":"loss of ")+money(Math.abs(m.realized))+" ("+pct(pnlPct)+"). "+(m.realized>0?"This sale locked in a gain.":"This sale locked in a loss.");
if(m.rangePosition>0.8)timing="Your sale was near the recent high, in the top 20% of the last 120 simulated seconds. Based on this short window, the exit was relatively well timed. It is impossible to know whether price would have risen further.";
else if(m.rangePosition<0.25)timing="Your sale was near the recent low, in the bottom 25% of the recent range. If your plan had not changed, this may have been a reactive exit. Check whether support actually failed before selling next time.";
else if(m.trend>0.03)timing="The short-term trend was rising by "+pct(m.trend)+". You sold before the recent high. That may have been early if your plan was to follow the trend, but taking a gain or reducing risk can still be reasonable.";
else if(m.trend< -0.03)timing="The short-term trend was falling by "+pct(Math.abs(m.trend))+". Selling while the trend weakens can reduce further exposure. Compare the exit with your planned risk limit.";
else timing="Recent price action was mostly sideways. There is no strong trend evidence that makes this exit clearly early or late. A pre-set target or invalidation level would make the decision easier to assess.";
pattern="Recent range: "+money(m.priorLow)+" to "+money(m.priorHigh)+". Your exit at "+money(t.price)+" sits "+Math.round(m.rangePosition*100)+"% of the way from that range's low to its high.";rangeRisk="Your sale price was "+money(t.price)+". The recent high was "+money(m.priorHigh)+" and the recent low was "+money(m.priorLow)+". This shows where the exit sat in the recent range, but it cannot prove what price would have happened next.";
sizing="You sold "+t.shares+" of the "+m.beforeShares+" shares you held before the order. "+(holdings[t.ticker]?"You still hold "+holdings[t.ticker].shares+" shares, so this was a partial exit.":"You closed the entire position in "+t.ticker+".");
next="Review why you entered the position. If the original setup is still valid, a partial sale can reduce exposure while keeping some shares. If the setup has failed, follow the exit level you planned rather than hoping for a recovery.";
}
$("feedbackBadge").textContent=buy?"BUY REVIEW":"SELL REVIEW";$("feedbackTitle").textContent=buy?"Was this a good entry?":"How well did you time the sale?";$("feedbackSummary").textContent="The market is paused at "+t.time+" on Day "+day+". This review uses the price information available when you placed the order.";
$("feedbackStats").innerHTML=[["ORDER VALUE",money(t.total)],["PRICE PER SHARE",money(t.price)],["PORTFOLIO EXPOSURE",pct(m.exposure)],...(buy?[["SHARES BOUGHT",String(t.shares)]]:[["REALIZED RESULT",(m.realized>=0?"+":"")+money(m.realized)],["RETURN ON COST",pct(m.costBasis?m.realized/m.costBasis*100:0)]])].map(x=>'<div class="daily-stat"><small>'+x[0]+'</small><strong>'+x[1]+'</strong></div>').join("");
$("feedbackSections").innerHTML=[["Timing assessment",timing],["Chart reading",pattern],["Recent-range reward and risk",rangeRisk],["Position sizing",sizing],["Trade outcome",outcome],["Next time",next]].map(x=>'<section class="feedback-section"><h3>'+x[0]+'</h3><p>'+x[1]+'</p></section>').join("");
$("feedbackChartCaption").textContent="The blue marker shows your trade price. Dashed guides show the recent high and low before the order. Compare the shape around your entry or exit. This chart explains past price action, not a guaranteed future pattern.";
$("tradeFeedbackModal").classList.remove("hidden");drawFeedbackChart(t,m);}
function drawFeedbackChart(t,m){let canvas=$("feedbackChart"),ctx=canvas.getContext("2d"),w=canvas.clientWidth||580,h=canvas.clientHeight||170,dpr=window.devicePixelRatio||1;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);let data=company(t.ticker).history.slice(-90),lo=Math.min(...data,m.priorLow),hi=Math.max(...data,m.priorHigh),pad=(hi-lo)*0.15||t.price*0.01;lo-=pad;hi+=pad;let x=i=>12+i*(w-24)/Math.max(1,data.length-1),y=v=>8+(hi-v)/(hi-lo)*(h-25);ctx.strokeStyle="#26394e";ctx.font='9px "DM Mono"';for(let i=0;i<3;i++){let yy=8+i*(h-25)/2;ctx.beginPath();ctx.moveTo(10,yy);ctx.lineTo(w-10,yy);ctx.stroke()}ctx.setLineDash([4,4]);ctx.strokeStyle="#a87946";[m.priorLow,m.priorHigh].forEach(v=>{ctx.beginPath();ctx.moveTo(10,y(v));ctx.lineTo(w-10,y(v));ctx.stroke()});ctx.setLineDash([]);ctx.beginPath();data.forEach((v,i)=>i?ctx.lineTo(x(i),y(v)):ctx.moveTo(x(i),y(v)));ctx.strokeStyle="#62aaff";ctx.lineWidth=2;ctx.stroke();let xx=x(data.length-1),yy=y(t.price);ctx.fillStyle="#62aaff";ctx.beginPath();ctx.arc(xx,yy,5,0,Math.PI*2);ctx.fill();ctx.fillStyle="#c7d8ea";ctx.fillText((t.side==="buy"?"BUY ":"SELL ")+money(t.price),Math.max(12,xx-95),Math.max(13,yy-10));ctx.fillStyle="#c9a16e";ctx.fillText("RECENT HIGH",12,Math.max(12,y(m.priorHigh)-4));ctx.fillText("RECENT LOW",12,Math.min(h-10,y(m.priorLow)+12));}
function closeTradeFeedback(){$("tradeFeedbackModal").classList.add("hidden");if(pausedForFeedback&&marketOpen&&!onlineMode){pausedForFeedback=false;timer=setInterval(marketTick,1000);showToast("Market resumed.");}}
function marketTick(){
 if(onlineMode||!marketOpen||pausedForFeedback)return;
 tick++;const absoluteSecond=(day-1)*DAY_SECONDS+tick;
 const marketShock=normalNoise()*.00006,sectorShocks={};
 companies.forEach(c=>{if(sectorShocks[c.sector]===undefined)sectorShocks[c.sector]=normalNoise()*.000035});
 companies.forEach(c=>{
  const previous=c.price,lookback=c.history[Math.max(0,c.history.length-31)]||previous;
  const momentum=clamp((previous/lookback-1)*.006,-c.vol*.35,c.vol*.35);
  const sizeFactor=clamp(Math.pow(1000/Math.max(c.cap,1),.12),.85,1.25);
  const idiosyncratic=normalNoise()*c.vol*sizeFactor;
  const sectorMove=sectorShocks[c.sector]*(c.sectorBeta||.35);
  const marketMove=marketShock*c.beta;
  const drift=(c.trend||0)/DAY_SECONDS;
  const rareEvent=Math.random()<.00007?normalNoise()*c.vol*7:0;
  const maxMove=previous>=5000?.025:previous>=1000?.018:.012;
  const change=clamp(idiosyncratic+sectorMove+marketMove+momentum+drift+rareEvent,-maxMove,maxMove);
  c.price=Math.max(.75,previous*(1+change));
  c.history.push(c.price);if(c.history.length>1200)c.history.shift();
  c.dayHigh=Math.max(c.dayHigh,c.price);c.dayLow=Math.min(c.dayLow,c.price);
  c.candles.push({open:previous,high:Math.max(previous,c.price)*(1+Math.abs(normalNoise())*c.vol*.55),low:Math.min(previous,c.price)*(1-Math.abs(normalNoise())*c.vol*.55),close:c.price,second:absoluteSecond,volume:Math.max(1000,Math.round((Math.random()*.7+.3)*1000000/(1+c.vol*1000)))});
  if(c.candles.length>30000)c.candles.shift();
 });
 renderMetrics();renderStocks();renderSelected();renderHoldings();
 if(tick%5===0){keepSavedLeaderboardValue=false;savePlayerProgress();renderLeaderboard();}
 if(tick>=DAY_SECONDS)closeDay();
}
function renderDailyReport(dayTrades,openingPortfolio,sessionDate=""){
 const end=portfolio(),change=end-openingPortfolio;
 const visibleCompanies=companies.filter(c=>!c.hidden);
 const winners=visibleCompanies.filter(c=>c.price>c.dayStart).length;
 const losers=visibleCompanies.length-winners;
 $("dailyTitle").textContent=sessionDate?"Market report · "+sessionDate:"Day "+day+" market report";
 $("dailyStats").innerHTML=[
  ["PORTFOLIO VALUE",money(end)],
  ["DAILY CHANGE",(change>=0?"+":"")+money(change)],
  ["DAILY RETURN",pct(change/Math.max(1,openingPortfolio)*100)],
  ["TRADES PLACED",String(dayTrades)],
  ["CASH REMAINING",money(cash)],
  ["SHARES HELD",String(Object.values(holdings).reduce((s,h)=>s+h.shares,0))]
 ].map(x=>'<div class="daily-stat"><small>'+x[0]+'</small><strong>'+x[1]+'</strong></div>').join("");
 $("dailyText").textContent=winners+" of "+visibleCompanies.length+" companies finished higher and "+losers+" finished lower. This report summarizes your trading activity for the completed session.";
 $("nextDayBtn").textContent=onlineMode?"Close report":"Continue";
 $("dailyModal").classList.remove("hidden");
 renderQuests();
}
function closeDay(){
 if(onlineMode)return;
 if(!marketOpen)return;
 marketOpen=false;
 if(timer)clearInterval(timer);
 companies.forEach(c=>c.dayBars.push({day:day,open:c.dayOpen,high:c.dayHigh,low:c.dayLow,close:c.price}));
 renderMetrics();updateOrder();
 const dayTrades=history.length-dayStartHistory;
 if(dayTrades>0)renderDailyReport(dayTrades,dayStartValue);
 else $("dailyModal").classList.add("hidden");
}
function nextDay(){if(onlineMode){showToast("The shared market follows the exchange calendar and advances automatically.");return;}keepSavedLeaderboardValue=false;day++;tick=0;marketOpen=true;companies.forEach(c=>{c.dayStart=c.price;c.dayOpen=c.price;c.dayHigh=c.price;c.dayLow=c.price});dayStartValue=portfolio();dayStartCash=cash;dayStartHistory=history.length;$("dailyModal").classList.add("hidden");$("quantity").value=5;renderAll();timer=setInterval(marketTick,1000);savePlayerProgress();showToast("Day "+day+" started. Your cash and shares carried over.");}
function showToast(s){let el=$("toast");el.textContent=s;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),3000)}
function openHelp(){$("helpModal").classList.remove("hidden")}
document.addEventListener("click",e=>{
 let row=e.target.closest("tr[data-stock]");
 if(row&&!e.target.closest("[data-buy]"))selectStock(row.dataset.stock);
 let buy=e.target.closest("[data-buy]");
 if(buy){selectStock(buy.dataset.buy);setSide("buy");$("quantity").focus()}
 let tradeSideButton=e.target.closest(".trade-side");
 if(tradeSideButton)setSide(tradeSideButton.dataset.side);
 let quick=e.target.closest("[data-qty]");
 if(quick){let value=quick.dataset.qty;$("quantity").value=value==="max"?(side==="buy"?Math.floor(cash/company(selected).price):holdings[selected]?.shares||0):value;updateOrder();renderSizing()}
 let intervalButton=e.target.closest("[data-interval]");
 if(intervalButton){interval=intervalButton.dataset.interval;if(interval!=="1s")stats.intervalViewed=true;if(interval==="1d")stats.intervalLongViewed=true;document.querySelectorAll("[data-interval]").forEach(b=>b.classList.toggle("active",b===intervalButton));renderChart();renderQuests()}
 let chartButton=e.target.closest("[data-chart]");
 if(chartButton){chartType=chartButton.dataset.chart;if(chartType==="candles")stats.candlesViewed=true;document.querySelectorAll("[data-chart]").forEach(b=>b.classList.toggle("active",b===chartButton));renderChart();renderQuests()}
 let finalAnswer=e.target.closest("[data-final-answer]");
 if(finalAnswer&&lessonPhase==="final"&&!finalQuizComplete&&finalQuizAnswer===null){
  finalQuizAnswer=Number(finalAnswer.dataset.finalAnswer);
  finalQuizResults[finalQuizIndex]=finalQuizAnswer===finalQuiz[finalQuizIndex].correct;
  renderLesson();savePlayerProgress();
 }
 let lessonAnswer=e.target.closest("[data-answer]");
 if(lessonAnswer&&lessonPhase==="quiz"){
  const question=prepareLessonQuestion(lessonIndex),choice=Number(lessonAnswer.dataset.answer);
  lessonAnswers[lessonIndex]=choice;
  if(choice===question.correct)lessonVisits.add(lessonIndex);
  renderLesson();renderQuests();savePlayerProgress();
 }
});
$("quantity").addEventListener("input",()=>{updateOrder();renderSizing();updateRisk()});$("minusQty").onclick=()=>{$("quantity").value=Math.max(1,(Number($("quantity").value)||1)-1);updateOrder();renderSizing();updateRisk()};$("plusQty").onclick=()=>{$("quantity").value=(Number($("quantity").value)||0)+1;updateOrder();renderSizing();updateRisk()};$("executeTrade").onclick=trade;$("stockSearch").addEventListener("input",renderStocks);$("nextLesson").onclick=()=>{
 if(lessonPhase==="final"){
  if(finalQuizComplete){
   finalQuiz=buildFinalQuiz();finalQuizIndex=0;finalQuizAnswer=null;finalQuizResults=[];finalQuizComplete=false;
   renderLesson();savePlayerProgress();return;
  }
  if(finalQuizAnswer===null)return;
  if(finalQuizIndex<finalQuiz.length-1){finalQuizIndex++;finalQuizAnswer=null}else{finalQuizComplete=true}
  renderLesson();savePlayerProgress();return;
 }
 if(lessonPhase==="study"){
  lessonPhase="quiz";prepareLessonQuestion(lessonIndex);renderLesson();savePlayerProgress();return;
 }
 const question=prepareLessonQuestion(lessonIndex);
 if(lessonAnswers[lessonIndex]!==question.correct)return;
 if(lessonIndex<lessons.length-1){
  lessonIndex++;lessonPhase="study";prepareLessonQuestion(lessonIndex);renderLesson();
 }else{
  finalQuiz=buildFinalQuiz();finalQuizIndex=0;finalQuizAnswer=null;finalQuizResults=[];finalQuizComplete=false;lessonPhase="final";renderLesson();
 }
 savePlayerProgress();
};
$("prevLesson").onclick=()=>{
 if(lessonPhase==="final")return;
 if(lessonPhase==="quiz"){lessonPhase="study";renderLesson();savePlayerProgress();return}
 if(lessonIndex>0){lessonIndex--;lessonPhase="study";renderLesson();savePlayerProgress()}
};
$("helpBtn").onclick=openHelp;$("closeHelp").onclick=$("gotIt").onclick=()=>$("helpModal").classList.add("hidden");$("nextDayBtn").onclick=()=>{if(onlineMode){$("dailyModal").classList.add("hidden");return;}nextDay();};$("feedbackCloseBtn").onclick=closeTradeFeedback;$("riskStop").addEventListener("input",updateRisk);$("priceChart").addEventListener("mousemove",e=>{let c=company(selected),rect=$("priceChart").getBoundingClientRect(),bars=buildBars(c),x=e.clientX-rect.left,idx=clamp(Math.round((x-58)/(rect.width-70)*(bars.length-1)),0,bars.length-1);let tip=$("chartTooltip"),bar=bars[idx];tip.style.display="block";tip.style.left=clamp(x+10,0,rect.width-130)+"px";tip.textContent=bar?money(bar.close)+" · "+interval.toUpperCase():""});$("priceChart").addEventListener("mouseleave",()=>$("chartTooltip").style.display="none");window.addEventListener("resize",()=>{renderChart();if(lessonPhase!=="final"&&lessons[lessonIndex]?.kind==="pattern")drawPattern();if(!$("tradeFeedbackModal").classList.contains("hidden")&&history[0])drawFeedbackChart(history[0],{priorLow:history[0].priorLow,priorHigh:history[0].priorHigh})});
$("togglePasswordBtn").addEventListener("click",()=>{const input=$("accountPassword"),button=$("togglePasswordBtn"),showing=input.type==="password";input.type=showing?"text":"password";button.setAttribute("aria-label",showing?"Hide password":"Show password");button.setAttribute("title",showing?"Hide password":"Show password");button.setAttribute("aria-pressed",String(showing));button.innerHTML=showing?'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 3l18 18M10.6 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.1 3.8M6.2 6.2C3.5 8.1 2 12 2 12s3.6 7 10 7a10 10 0 0 0 4-.8"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';});
$("accountForm").addEventListener("submit",createOnlineAccount);
$("signInBtn").addEventListener("click",toggleAccountMode);
$("logoutBtn").addEventListener("click",signOutOnline);
$("finishProfileBtn").addEventListener("click",finishPendingProfile);
window.addEventListener("beforeunload",savePlayerProgress);
startOnlinePlayer();
 clockTimer=setInterval(()=>{if(!companies.length)return;$("marketClock").textContent="DAY "+String(day).padStart(2,"0")+" · "+(onlineMode?easternClock():clockTime())},200);
})();