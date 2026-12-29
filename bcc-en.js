/* Echo · Kalundborg in English (29.12.2026, Julian: „gern allgemein bc/kaloundburg auf englisch").
   Der Wettbewerb läuft auf Englisch, also soll der Stoff auch so im Kopf liegen — nicht als auswendig
   gelernter Satz, sondern als normale Lernsprache. Schalter oben auf der Seite, Speicher 'echo-bcc'.en.
   Aufbau wie im deutschen Pfad: { t, st: [[Titel, Häppchen, Frage, Kurzfassung], …], sum, x }.
   Erster Block: Biotech, Bioprozess und Cases — das, worüber am Tisch geredet wird.
   Fehlt ein Baustein hier, zeigt Echo den deutschen Text; der Schalter sagt, wie viele schon übersetzt sind. */
'use strict';
window.BCCEN = {
  a7: { t: 'Overflow: when too much sugar hurts', st: [
    ['The effect', 'Give a cell a lot of sugar at once and respiration cannot keep up. The surplus spills over into a by-product, even when oxygen is plentiful.', 'What happens when a cell gets too much sugar at once?', 'Respiration lags behind and the surplus becomes a by-product.'],
    ['Who makes what', 'Yeast makes ethanol, known as the Crabtree effect. E. coli makes acetate. Animal cells make lactate, called the Warburg effect in cancer cells.', 'Match them: yeast, E. coli, animal cell.', 'Yeast: ethanol. E. coli: acetate. Animal cell: lactate.'],
    ['Why it hurts', 'Twice over: the carbon is lost, and acetate or lactate slow growth down. In animal cell culture ammonium from glutamine adds to it.', 'Name the two costs of overflow.', 'Carbon lost from the product, and growth inhibited.'],
    ['The fix', 'Feed sugar slowly so only a little sits in the tank at any time. The cells then respire all of it. That is the core idea of fed-batch.', 'How do you avoid overflow?', 'Feed the sugar slowly and keep its concentration low.'],
  ], sum: 'Too much sugar overloads respiration. Yeast spills ethanol, E. coli acetate, animal cells lactate. It costs yield and inhibits growth; slow feeding is the answer.' },
  a9: { t: 'Which host for which protein', st: [
    ['Bacteria', 'E. coli grows fast and cheaply, doubling in roughly 20 to 30 minutes. It normally cannot attach sugar chains to proteins. Good for small, simple proteins.', 'Strength and weakness of E. coli?', 'Fast and cheap, but no glycosylation.'],
    ['Yeast', 'Yeast is robust, has a long safety record and can secrete proteins. Insulin, for example, is made in yeast or in E. coli.', 'What speaks for yeast?', 'Robust, safe, and it secretes the protein.'],
    ['Filamentous fungi', 'Fungi such as Aspergillus secrete enzymes in huge amounts. The price is a viscous broth that is hard to aerate.', 'Upside and downside of filamentous fungi?', 'Very high secreted enzyme titres, but a viscous broth.'],
    ['Mammalian cells', 'Antibodies need human-like glycans. CHO cells from hamster can do that. They grow slowly, about one division a day, and need expensive medium.', 'Why pay for mammalian cells for antibodies?', 'Only they add human-like sugar chains.'],
  ], sum: 'E. coli for simple proteins, yeast for robust secretion, filamentous fungi for bulk enzymes, mammalian cells for glycosylated antibodies. The more complex the protein, the dearer the host.' },
  a10: { t: 'Fats and omega-3', st: [
    ['Structure', 'A fat is three fatty acids on a glycerol backbone. Saturated chains are straight and pack tightly, so the fat is solid. Double bonds kink the chains and keep it liquid.', 'Why is fish oil liquid and butter solid?', 'Many double bonds kink the chains so they pack poorly.'],
    ['Omega-3', 'The long omega-3 that matter are EPA and DHA. Humans convert plant-derived ALA into them only in small amounts.', 'Why is linseed oil a limited omega-3 source?', 'It supplies ALA, and we convert little of it into EPA and DHA.'],
    ['Where fish get it', 'Fish obtain EPA and DHA mainly through the food chain. At its base sit microalgae, which synthesise them.', 'Who originally makes EPA and DHA?', 'Microalgae; fish accumulate them through the food chain.'],
    ['What that means for cell culture', 'Fish cells in a tank therefore do not automatically contain much omega-3. The fatty acids or their precursors have to come in through the medium.', 'Does cultivated fish automatically carry omega-3?', 'No. It has to be supplied through the medium.'],
  ], sum: 'Double bonds keep fat liquid. EPA and DHA come from microalgae and accumulate in fish. Cultivated fish cells need them supplied in the medium.' },
  a11: { t: 'Collagen and bite', st: [
    ['Structure', 'Collagen is a rope of three chains. Every third residue is glycine, because only the smallest residue fits into the centre of the rope.', 'Why is every third residue glycine?', 'Only the smallest residue fits the centre of the triple helix.'],
    ['Vitamin C', 'To make the rope hold, residues are modified after synthesis, and that needs vitamin C. Without it connective tissue weakens: scurvy.', 'What does collagen need vitamin C for?', 'For the modification that stabilises the triple helix.'],
    ['Why fish is tender', 'Fish collagen is less cross-linked and melts at a lower temperature. That is why fish flakes apart when cooked while beef needs braising.', 'Why does fish cook faster than beef?', 'Its collagen is less stable and melts earlier.'],
    ['For cell culture', 'Loose cells only give you mince. A fillet needs a scaffold the cells can align on. Starting with ingredients or blended products is far easier.', 'Why is a fillet harder than an ingredient?', 'Cells need a scaffold and alignment, otherwise it stays mince.'],
  ], sum: 'Collagen is a triple rope with glycine inside and needs vitamin C. Fish collagen melts earlier. Without a scaffold cultured cells give no texture, which is why most start with ingredients.' },
  b1: { t: 'Reading growth', st: [
    ['The curve', 'A culture starts sluggish, then grows at a steady rate, levels off and finally dies away. The phases are lag, exponential, stationary and decline.', 'Name the four phases.', 'Lag, exponential, stationary, decline.'],
    ['µ and doubling', 'µ is the growth rate per hour. Doubling time equals 0.69 divided by µ. At µ = 0.2 per hour that is about 3.5 hours.', 'How do you turn µ into doubling time?', '0.69 divided by µ.'],
    ['Ten times more', 'A tenfold increase takes a bit more than three doublings. A thousandfold takes ten. That is how you size any seed train.', 'How many doublings for a factor of 1000?', 'Ten, because 2 to the power of 10 is about 1000.'],
    ['What it means for fish cells', 'Bacteria need hours for a factor of 1000. Animal cells dividing once a day need ten days. A lot can contaminate in that time.', 'Why is slow growth a cost problem?', 'The tank is tied up for longer and the contamination risk rises.'],
  ], sum: 'Doubling time is 0.69 over µ. A factor of 1000 means ten doublings: hours for bacteria, about ten days for animal cells, and that costs tank time and safety.' },
  b2: { t: 'Batch, fed-batch, continuous', st: [
    ['Batch', 'Everything in, wait, harvest. Simple and robust. But a lot of sugar at the start causes overflow, and cleaning costs idle time.', 'Upside and downside of batch?', 'Simple and robust, but overflow and plenty of downtime.'],
    ['Fed-batch', 'You start small and feed sugar continuously. That reaches very high cell densities without overflow. It is the standard for enzymes and insulin.', 'Why is fed-batch the standard?', 'High cell density without overflow.'],
    ['Continuous', 'Fresh medium flows in, the same volume of broth flows out, for weeks. The tank is productive almost all the time. Mycoprotein is made this way.', 'What is the big advantage of continuous operation?', 'Almost no downtime, the tank keeps producing.'],
    ['The catch', 'Long runs give contaminants and mutants time. Faster-growing variants take over, often ones that have dropped the product.', 'Two risks of long runs?', 'Contamination and mutants that lose the product.'],
  ], sum: 'Batch is simple, fed-batch gives density without overflow, continuous uses the tank best. The price of long runs is contamination and mutants.' },
  b3: { t: 'Oxygen: the classic bottleneck', st: [
    ['The problem', 'Only about 8 mg of oxygen dissolves per litre of water. A dense culture consumes that within seconds to minutes. It has to be resupplied constantly.', 'Why does oxygen run short so quickly?', 'It barely dissolves in water, so the reservoir lasts only moments.'],
    ['kLa', 'kLa describes how fast oxygen moves from bubbles into the water. More stirring and smaller bubbles raise it. Supply equals kLa times the gap to saturation.', 'What raises kLa?', 'Stronger stirring and smaller bubbles, that is, more surface area.'],
    ['The ceiling', 'If the culture needs more than you can deliver, dissolved oxygen drops to zero. From then on the stirrer sets the pace, not the biology.', 'What limits a dense culture?', 'Oxygen supply, so engineering rather than biology.'],
    ['With animal cells', 'Animal cells need less oxygen but tolerate bursting bubbles and shear poorly. So you cannot simply stir harder.', 'Why can you not just stir harder with animal cells?', 'They have no cell wall; shear and bubbles damage them.'],
  ], sum: 'Oxygen hardly dissolves and must be fed continuously. kLa measures how well that works. In dense cultures supply limits growth, and with animal cells shear limits it too.' },
  b4: { t: 'Scale-up: why big is different', st: [
    ['Surface area', 'Make a tank ten times wider and taller and its volume grows a thousandfold while its wall grows only a hundredfold. Per litre you keep a tenth of the cooling surface.', 'What happens to cooling surface per litre when you scale up?', 'It shrinks, because volume grows faster than surface.'],
    ['Heat', 'Respiring cells heat the broth: roughly 460 kJ per mole of oxygen consumed. In a large tank cooling often becomes the bottleneck.', 'Where does the heat in the tank come from?', 'From respiration, about 460 kJ per mole of oxygen.'],
    ['Mixing', 'In the lab everything is mixed within seconds; in a large tank it can take minutes. Near the feed point there is too much sugar, far away too little oxygen.', 'What does poor mixing mean for the cells?', 'They travel through zones of excess sugar and oxygen starvation.'],
    ['The remedy', 'Test early at small scale under deliberately bad conditions: scale-down. If the strain survives that, the big tank is far less risky.', 'What is scale-down?', 'Reproducing large-tank conditions in a small vessel and testing them.'],
  ], sum: 'Scaling up shrinks cooling surface per litre and slows mixing. Cells experience zones of excess sugar and low oxygen, so you test that small first.' },
  b5: { t: 'Titre, yield, productivity', st: [
    ['Titre', 'Titre is product per litre, say 50 g/L. A high titre means less water to remove. It mainly cuts the cost of downstream processing.', 'What does a high titre reduce?', 'Downstream cost, because there is less water to remove.'],
    ['Yield', 'Yield is product per gram of sugar. It decides your raw material cost. For cheap bulk products it is the number that matters most.', 'When does yield matter most?', 'For cheap bulk products, where feedstock sets the price.'],
    ['Productivity', 'Productivity is product per litre and hour. It tells you how much tank you have to buy. Twice as fast means half the plant.', 'What does productivity determine?', 'How big the plant has to be, so the capital cost.'],
    ['The trade-off', 'Maximising all three at once is rare. Expensive drug: quality and titre. Cheap protein: yield and productivity. Ask first what the product may cost.', 'Which question comes before optimising?', 'What the product is allowed to cost. That decides which number counts.'],
  ], sum: 'Titre cuts purification, yield cuts feedstock, productivity cuts capital. Which one rules depends on the price of the product.' },
  b6: { t: 'Downstream: from broth to product', st: [
    ['The order', 'First remove the cells, then capture, then polish, then formulate. You take out the water first, because water is nearly all of it.', 'Name the four steps.', 'Remove cells, capture, polish, formulate.'],
    ['Inside or outside', 'If the cell secretes the product, filtration may be enough. If it stays inside, you have to break the cell open and carry everything else along.', 'Why is a secreted product cheaper?', 'No cell disruption and far fewer contaminants.'],
    ['Losses multiply', 'Four steps at 90 percent each leave about 66 percent. Every extra step costs product, not just money.', 'What is left after four steps at 90 percent?', 'About 66 percent, because losses multiply.'],
    ['Share of cost', 'For pharmaceuticals, downstream often dominates the cost. For mycoprotein the whole cell is the product, so downstream is far simpler.', 'Why is biomass so cheap to purify?', 'The whole cell is the product, nothing has to be extracted.'],
  ], sum: 'Remove, capture, polish, formulate. Secreted products are cheaper, losses multiply, and if the cell itself is the product most of downstream disappears.' },
  b7: { t: 'Working sterile', st: [
    ['Why', 'A stray bacterium dividing every 30 minutes outruns an animal cell by a billionfold within days. A single germ can destroy a run.', 'Why is one germ enough to ruin a cell culture?', 'It grows far faster and takes over the tank.'],
    ['How', 'Tank and medium are usually steam sterilised at 121 °C, air is filtered. Heat-sensitive components are filtered as well.', 'How do tank, air and sensitive components become sterile?', 'Steam at 121 °C, and filters for air and sensitive components.'],
    ['Natural protection', 'Some processes protect themselves: low pH with yeast and fungi, high salt or high temperature. Fish cells have no such advantage.', 'How can a process protect itself?', 'Through conditions contaminants dislike, such as low pH.'],
    ['Cost consequence', 'Pharmaceutical-grade cleanliness makes plants expensive. Cheap food has to reach food hygiene without pharma overhead. For cell culture that is still an open question.', 'What is the core hygiene question for cultivated fish?', 'Staying clean enough without the cost of a pharma plant.'],
  ], sum: 'Fast germs outrun slow cells, hence steam, filters and closed tanks. Fungi are often protected by low pH, fish cells are not. Pharma-grade cleanliness is too dear for food.' },
  b8: { t: 'Medium: the food in the tank', st: [
    ['Simple', 'Microbes get by on sugar, ammonia and salts. That costs cents per litre. They build the rest themselves.', 'What do microbes need in the medium?', 'Sugar, ammonia and salts.'],
    ['Demanding', 'Animal cells additionally need amino acids, vitamins and growth factors. Those signalling proteins tell the cell to divide.', 'What do animal cells need on top?', 'Amino acids, vitamins and growth factors as a division signal.'],
    ['The cost driver', 'Growth factors are present in traces only, yet at research grade they are enormously expensive. They often make up most of the medium cost.', 'What makes cell culture medium so expensive?', 'Growth factors, despite the tiny amounts.'],
    ['The levers', 'It gets cheaper with food grade instead of pharma grade, self-fermented factors, medium recycling and cells that need fewer signals. Calf serum is costly and ethically awkward.', 'Name two levers for cheaper medium.', 'For example food grade, recycling, or self-fermented factors.'],
  ], sum: 'Microbes need sugar, ammonia and salts. Animal cells also need growth factors, and those set the price. The levers are food grade, recycling and making the factors yourself.' },
  c1: { t: 'Three kinds of fermentation for food', st: [
    ['Traditional', 'Microbes transform an existing food: yoghurt, tempeh, sourdough. You gain flavour and better digestibility.', 'What is traditional fermentation?', 'Microbes transform an existing food, milk into yoghurt for instance.'],
    ['Biomass', 'Here the microbe itself is the food, as with mycoprotein. Upside: fast, protein-rich, little downstream.', 'In biomass fermentation, what is the product?', 'The microbe itself.'],
    ['Precision', 'The microbe builds a single ingredient, a milk protein or chymosin for cheese. Upside: exactly that molecule. Downside: purification.', 'In precision fermentation, what is the product?', 'A single defined ingredient made by the microbe.'],
    ['How cell culture differs', 'Cell culture multiplies real animal cells. That is not microbial fermentation, and it is much slower and dearer. Discussions often blur the two.', 'How does cell culture differ?', 'Real animal cells grow instead of microbes, slower and more expensive.'],
  ], sum: 'Traditional transforms a food, biomass is the food, precision delivers one ingredient. Cell culture grows animal cells and is a category of its own.' },
  c2: { t: 'Understanding mycoprotein', st: [
    ['What it is', 'Mycoprotein is the cell mass of a filamentous fungus, usually Fusarium. Its filaments are naturally fibrous, not unlike meat.', 'Why does a filamentous fungus suit meat alternatives?', 'Its filaments bring the fibrous structure with them.'],
    ['Nutrition', 'It carries plenty of protein with all essential amino acids, fibre from the cell wall and little saturated fat.', 'Name two nutritional advantages.', 'Complete protein and fibre from the cell wall.'],
    ['The RNA problem', 'Fast-growing cells are rich in RNA. Humans break it down to uric acid, which promotes gout. So the biomass is heated briefly until the cell\u2019s own enzymes degrade the RNA.', 'Why does the RNA have to go, and how?', 'It becomes uric acid. A brief heat step lets the cell\u2019s own enzymes degrade it.'],
    ['What it costs', 'Heating removes other material along with the RNA, up to about 30 percent of the mass. Better RNA reduction is therefore money.', 'What does RNA removal cost?', 'Up to roughly 30 percent of the biomass.'],
  ], sum: 'Mycoprotein is fibrous fungal mass with complete protein and fibre. Uric acid forces RNA reduction, which costs up to about 30 percent of the mass. That is a real lever.' },
  c3: { t: 'Fish cells in a tank', st: [
    ['Getting started', 'You take cells from a fish and need a line that keeps dividing. Ordinary cells stop after a limited number of divisions.', 'Why do you need an immortalised line?', 'Ordinary cells stop after a limited number of divisions.'],
    ['The fish advantage', 'Fish cells grow at lower temperatures, roughly 15 to 28 °C depending on species. That saves heating but tends to make them slower.', 'Upside and downside of the low temperature?', 'Less heating, but slower growth.'],
    ['Adherent or suspension', 'Many animal cells want to attach to a surface. In a tank you then need microcarriers, or cells that have learned to grow in suspension.', 'Why is suspension growth so valuable?', 'It scales up in a plain tank without carrier surfaces.'],
    ['Cell density', 'Animal cell cultures reach far less mass per litre than microbes. So you need more tank volume and more medium per kilo.', 'What follows from the low cell density?', 'More tank volume and more medium per kilogram of product.'],
  ], sum: 'You need an immortalised line, ideally in suspension, and affordable medium. Low temperature saves energy, but density and speed are low, which makes every kilo expensive.' },
  c4: { t: 'Water in the bioindustry', st: [
    ['What for', 'Most water demand usually sits not in the product but in cleaning, cooling and steam. That is where you look first.', 'Where does most of the water go?', 'Into cleaning, cooling and steam, not into the product.'],
    ['Fit for purpose', 'Not every use needs drinking water. Cooling works with lower grades. The principle is called fit for purpose.', 'What does fit for purpose mean?', 'Each use gets only the water quality it actually needs.'],
    ['Treat and reuse', 'Wastewater load is measured as COD, the oxygen demand of the pollution. Biology degrades it, membranes hold back salt and residues.', 'What does COD measure, and what do membranes do?', 'Pollution as oxygen demand; membranes retain residues and salt.'],
    ['The catch', 'Reuse concentrates salts and costs electricity, and the remaining brine has to go somewhere. Hence: avoid first, reuse second, treat third.', 'What is the order of priority in saving water?', 'Avoid first, then reuse, then treat.'],
  ], sum: 'Most water goes to cleaning, cooling and steam. Each use gets only the grade it needs. Avoid, reuse, treat — and salt and electricity are the downside.' },
  c5: { t: 'Symbiosis: one plant\u2019s waste', st: [
    ['The idea', 'In Kalundborg neighbouring plants use each other\u2019s residual streams: steam, water, sludge, gypsum. One plant\u2019s waste is the next one\u2019s feedstock.', 'Explain industrial symbiosis in one sentence.', 'One plant\u2019s residual stream is the next plant\u2019s raw material.'],
    ['Why it works', 'Three things help: short distances, reliable volumes and trust. Steam and water cannot travel far.', 'Which three conditions does it need?', 'Proximity, reliable volumes, trust.'],
    ['It has to pay', 'The exchanges grew step by step out of individual contracts that made sense for both sides. The environmental benefit followed.', 'Why did the relationships hold?', 'Every single contract paid off for both parties.'],
    ['The risk', 'If a partner fails or changes its process, the other one loses a stream. Every symbiosis therefore needs a plan B.', 'What is the weak point?', 'Dependency: if a partner drops out, the stream is gone.'],
  ], sum: 'Symbiosis means a residual stream becomes the neighbour\u2019s feedstock. It needs proximity, stable volumes, trust and a contract that pays both sides. Dependency is the weak point.' },
  c6: { t: 'Estimating cost per kilo', st: [
    ['Two blocks', 'Costs split into running costs (feedstock, energy, labour) and investment (the plant, spread over years). In short: opex and capex.', 'What are opex and capex?', 'Running costs, and the investment spread over years.'],
    ['Feedstock first', 'Feedstock cost per kilo equals price divided by yield. Sugar at 0.40 € with a yield of 0.5 gives 0.80 € per kilo of biomass.', 'How do you calculate feedstock cost per kilo?', 'Price of the feedstock divided by the yield.'],
    ['Utilisation', 'The plant costs money even when idle. Half utilisation doubles the capital share per kilo. That is why continuous operation pays.', 'What does half utilisation do to costs?', 'It doubles the capital share per kilo.'],
    ['Size helps only so far', 'A plant twice the size does not cost twice as much, more like one and a half times. Feedstock cost per kilo, however, does not fall.', 'Which costs fall with size, which do not?', 'Capital per kilo falls, feedstock per kilo barely moves.'],
  ], sum: 'Cost is running cost plus spread investment. Feedstock per kilo is price over yield. Utilisation and size cut capital per kilo, not feedstock.' },
  c7: { t: 'Life cycle numbers without the traps', st: [
    ['Functional unit', 'Comparisons need the same basis. Per kilo of product, per kilo of protein and per 100 kcal produce different winners.', 'Which question comes first in any CO₂ comparison?', 'Per what? Per kilo, per protein or per calorie.'],
    ['System boundary', 'To the factory gate or to the plate? Leave out packaging, chilling or sugar farming and you look better.', 'What is the system boundary?', 'Which steps are counted and which are left out.'],
    ['Electricity decides', 'Fermentation and cell culture use a lot of electricity. On coal power the advantage can vanish; on wind power it is large.', 'Why does the footprint hinge on the grid mix?', 'Stirring, aeration and cooling consume a lot of electricity.'],
    ['Say it honestly', 'Give a range and name the assumption that moves it most. In front of a jury that is more credible than a precise number.', 'How do you present an uncertain number?', 'As a range, with the assumption that matters most.'],
  ], sum: 'Ask per what, and counted to where. For fermentation the grid mix decides. Present uncertain numbers as a range with the key assumption.' },
  c8: { t: 'Approval: why it takes years', st: [
    ['Novel food', 'Anything not consumed to a significant degree in the EU before 15 May 1997 counts as a novel food and needs authorisation.', 'What is a novel food?', 'A food without significant consumption in the EU before May 1997.'],
    ['The process', 'The company files safety data. EFSA assesses, the European Commission authorises together with the member states. Questions stop the clock.', 'Who assesses, who decides?', 'EFSA assesses, the Commission decides with the member states.'],
    ['What is examined', 'Composition, manufacturing, toxicity, allergens and nutrition. With fungi, for example, whether the strain can form mycotoxins.', 'Name three points that are examined.', 'For example composition, toxicity and allergens.'],
    ['What it means for the plan', 'Build authorisation in from the start, not at the end. Change the process substantially later and you may have to generate data again.', 'Why does approval belong at the beginning?', 'Later process changes can force new data.'],
  ], sum: 'Novel foods need EU authorisation. EFSA assesses safety, the Commission decides. Questions take time, so lock the process down early.' },
};
