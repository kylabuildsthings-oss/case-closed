"""Build the CASE CLOSED UK LLB case bank.

Run from the project root with:
    python3 tools/build_bank.py
"""

from __future__ import annotations

import json
import re
from pathlib import Path


SUBJECTS_BLOCK = """/* CASE CLOSED — paraphrased public-record case law for UK LLB revision.
   Headnotes are original wording, not copied from commercial databases. */

const SUBJECTS = [
  {
    id: "Tort Law",
    short: "Tort",
    icon: "assets/icon-tort.png",
    blurb: "Duty, breach, and the neighbour principle.",
  },
  {
    id: "Contract Law",
    short: "Contract",
    icon: "assets/icon-contract.png",
    blurb: "Offer, acceptance, and the bargain.",
  },
  {
    id: "Criminal Law",
    short: "Criminal",
    icon: "assets/icon-criminal.png",
    blurb: "Mens rea, actus reus, and defences.",
  },
  {
    id: "Land Law",
    short: "Land",
    icon: "assets/icon-land.png",
    blurb: "Estates, interests, and the land itself.",
  },
  {
    id: "Equity & Trusts",
    short: "Equity",
    icon: "assets/icon-equity.png",
    blurb: "Conscience, fiduciaries, and trusts.",
  },
  {
    id: "Public Law",
    short: "Public",
    icon: "assets/icon-public.png",
    blurb: "The state, review, and the constitution.",
  },
];

"""


# Each row is "case name | original, concise statement of principle".
# Keeping the source data here makes the generated JavaScript deterministic and
# lets editors review legal wording without touching serialization code.
RAW_CASES = {
    "Tort Law": r"""
Donoghue v Stevenson [1932]|A manufacturer may owe the ultimate consumer a duty to take reasonable care where harm from a defect is reasonably foreseeable and the parties are sufficiently proximate.
Caparo Industries plc v Dickman [1990]|In a novel duty situation, foreseeability and proximity must be accompanied by it being fair, just and reasonable to impose a duty.
Robinson v Chief Constable of West Yorkshire Police [2018]|Ordinary negligence principles apply to positive acts by public authorities; Caparo is not a universal checklist for every established duty category.
Murphy v Brentwood District Council [1991]|The cost of repairing a dangerously defective building is generally pure economic loss and is not recoverable in ordinary negligence.
Hedley Byrne & Co Ltd v Heller & Partners Ltd [1964]|A careless statement can generate liability for pure economic loss where responsibility is assumed and reasonable reliance follows, although an effective disclaimer may prevent liability.
Spring v Guardian Assurance plc [1994]|An employer who supplies a reference may owe its former employee a duty to take reasonable care in preparing it.
White v Jones [1995]|A solicitor may owe disappointed intended beneficiaries a duty where negligent delay defeats the testator's instruction and otherwise leaves a gap in legal protection.
Smith v Eric S Bush [1990]|A house buyer could reasonably rely on a surveyor's valuation, and a standard disclaimer was unreasonable under statutory controls.
Home Office v Dorset Yacht Co Ltd [1970]|Those controlling young offenders could owe a duty to prevent foreseeable damage caused when the offenders escaped through negligent supervision.
Hill v Chief Constable of West Yorkshire [1989]|The police did not owe an individual victim a duty over the investigation of an unidentified serial offender, reflecting both lack of proximity and policy concerns then applied.
Michael v Chief Constable of South Wales Police [2015]|A public authority is generally not liable merely for failing to protect a person from a third party unless an established exception, such as assumption of responsibility, applies.
Poole Borough Council v GN [2019]|Statutory child-protection functions do not by themselves create a private-law duty to prevent harm by third parties; ordinary negligence principles still govern.
Stovin v Wise [1996]|Liability for a pure omission is exceptional, and the existence of a statutory power does not normally create a common-law duty to exercise it.
Kent v Griffiths [2001]|Once an ambulance service accepted an emergency call, an unjustified delay could breach an assumed duty to the identified patient.
Alcock v Chief Constable of South Yorkshire Police [1992]|Secondary victims claiming psychiatric injury must satisfy controls including close ties, proximity in time and space, direct perception, and a sudden shocking event.
Page v Smith [1996]|A primary victim within the range of foreseeable physical injury may recover for psychiatric injury even when that psychiatric outcome was not itself foreseeable.
McLoughlin v O'Brian [1983]|A mother who encountered the immediate aftermath of a road accident could recover for psychiatric injury despite not witnessing the collision itself.
White v Chief Constable of South Yorkshire Police [1999]|Rescuers and employees receive no special route to psychiatric-harm damages and must qualify under the ordinary primary- or secondary-victim rules.
McFarlane v EE Caledonia Ltd [1994]|A person who feared for others from a safe distance was neither a primary victim nor sufficiently connected to recover as a secondary victim.
Bolton v Stone [1951]|A very small likelihood of cricket balls escaping the ground meant reasonable care did not require further precautions.
Paris v Stepney Borough Council [1951]|The seriousness of possible injury to a one-eyed worker made eye protection a reasonable precaution even if the chance of an accident was modest.
Watt v Hertfordshire County Council [1954]|The social value and urgency of a rescue can justify taking a risk that would be unreasonable in routine circumstances.
Latimer v AEC Ltd [1953]|Reasonable care required proportionate precautions, not closing an entire factory after practical measures had reduced an exceptional slipping risk.
Nettleship v Weston [1971]|A learner driver is judged by the objective standard of a reasonably competent driver, not by a lower standard based on inexperience.
Mullin v Richards [1998]|A child's conduct is measured against the reasonable child of the same age rather than the adult standard.
Bolam v Friern Hospital Management Committee [1957]|A clinician is ordinarily not negligent when acting in accordance with a responsible body of professional practice.
Bolitho v City and Hackney Health Authority [1998]|Professional opinion must withstand logical analysis; a court need not accept a body of practice that cannot rationally justify the risks taken.
Montgomery v Lanarkshire Health Board [2015]|A doctor must take reasonable care to explain material risks and reasonable alternatives, judged with attention to the particular patient's concerns.
Chester v Afshar [2004]|Where a surgeon failed to warn of a small inherent risk that then occurred, the court treated the warning duty as supporting recovery despite unusual causation difficulties.
Barnett v Chelsea and Kensington Hospital Management Committee [1969]|Negligent medical delay caused no liability because the patient would have died from poisoning even with proper treatment.
Bonnington Castings Ltd v Wardlaw [1956]|The claimant succeeds where the defendant's tortious exposure made a material contribution to an indivisible disease.
McGhee v National Coal Board [1973]|A failure to provide washing facilities materially increased the risk of dermatitis and supported an inference connecting the breach with the disease.
Fairchild v Glenhaven Funeral Services Ltd [2002]|Where several employers wrongfully exposed a worker to asbestos and science could not identify the causal source, materially increasing the risk could establish liability.
Barker v Corus UK Ltd [2006]|For mesothelioma risk, responsibility was apportioned by each defendant's contribution to the risk, a result later modified for employee claims by legislation.
Sienkiewicz v Greif (UK) Ltd [2011]|The Fairchild material-increase-in-risk approach can apply even where only one tortious source competes with environmental exposure.
Gregg v Scott [2005]|English negligence law generally does not award damages merely for reducing a patient's chance of recovery when probable factual causation is not shown.
Hotson v East Berkshire Area Health Authority [1987]|No recovery followed where the injury's disabling outcome was probably already inevitable before the negligent treatment.
The Wagon Mound (No 1) [1961]|Damage is too remote unless harm of the relevant kind was reasonably foreseeable at the time of breach.
Hughes v Lord Advocate [1963]|The precise sequence of events need not be foreseeable when the claimant suffers the same general type of injury as the foreseeable risk.
Smith v Leech Brain & Co Ltd [1962]|A defendant takes the victim as found and is liable when a foreseeable minor injury triggers unexpectedly grave consequences due to vulnerability.
Corr v IBC Vehicles Ltd [2008]|Suicide caused by severe depression following a workplace injury was not necessarily a new intervening act where it flowed from the original wrong.
Knightley v Johns [1982]|A senior officer's negligent instruction created a fresh and independent danger that broke the chain from the original road accident.
Scott v Shepherd [1773]|A dangerous object repeatedly thrown in instinctive self-preservation remained attributable to the person who first introduced it.
Rylands v Fletcher [1868]|A person who makes an extraordinary use of land and brings onto it something likely to cause mischief may be strictly liable when it escapes.
Transco plc v Stockport MBC [2003]|Rylands liability is confined to exceptionally hazardous, non-ordinary uses of land and requires an escape from the defendant's control.
Cambridge Water Co v Eastern Counties Leather plc [1994]|Foreseeability of the relevant type of damage is required for liability under Rylands and in nuisance.
Read v J Lyons & Co Ltd [1947]|Rylands did not apply where an explosion injured the claimant on the defendant's premises because nothing escaped from the land.
Hunter v Canary Wharf Ltd [1997]|Private nuisance protects interests in land, so a claimant generally needs a proprietary interest and cannot complain merely of blocked television reception.
Fearn v Board of Trustees of the Tate Gallery [2023]|Intense visual intrusion from a viewing platform can amount to nuisance where it substantially interferes with ordinary use and enjoyment of a home.
Sturges v Bridgman [1879]|A long-running activity does not become lawful merely because the claimant later develops neighbouring land; coming to the nuisance is no defence.
Coventry v Lawrence [2014]|Planning permission does not itself authorise a nuisance, though the character of the locality and the remedy remain fact-sensitive.
Sedleigh-Denfield v O'Callaghan [1940]|An occupier who knows of and adopts or continues a nuisance created by another may become liable for it.
Leakey v National Trust [1980]|An occupier aware of a natural hazard may owe a measured duty to take reasonable steps in light of both the risk and available resources.
Wilkinson v Downton [1897]|Deliberately using words or conduct calculated to cause severe distress can be actionable when recognised physical or psychiatric harm results.
Bird v Jones [1845]|False imprisonment requires total restraint; blocking only one direction while another route remains open is insufficient.
Collins v Wilcock [1984]|Physical contact beyond the ordinary incidents of daily life is a battery unless justified or consented to.
Letang v Cooper [1965]|An unintended injury caused by careless driving must be pursued in negligence rather than recast as the intentional tort of trespass.
Tomlinson v Congleton Borough Council [2003]|An occupier was not required to prevent an adult from choosing an obvious risk where the premises were not themselves unusually dangerous.
Wheat v E Lacon & Co Ltd [1966]|More than one person may be an occupier if each has sufficient control, and contractual arrangements do not conclusively decide that question.
British Railways Board v Herrington [1972]|An occupier owed trespassing children a duty of common humanity, paving the way for the statutory duty to non-visitors.
Jolley v Sutton LBC [2000]|An abandoned boat posed a foreseeable danger to children, and the precise way in which serious injury occurred did not make it too remote.
Lister v Hesley Hall Ltd [2001]|An employer may be vicariously liable where an employee's abuse is closely connected with the duties entrusted to him.
Mohamud v WM Morrison Supermarkets plc [2016]|A supermarket was liable where an employee's assault was an unbroken misuse of the position assigned to deal with customers.
Cox v Ministry of Justice [2016]|Vicarious liability may extend beyond contracts of employment where work is integrated into, and creates risk for, the defendant's enterprise.
Armes v Nottinghamshire County Council [2017]|A local authority was vicariously liable for abuse by foster carers where the relationship and enterprise risk justified treating it as employment-like.
Various Claimants v Catholic Child Welfare Society [2012]|A relationship akin to employment can support vicarious liability when the defendant's organisation placed the tortfeasor in a position that created the risk.
Barclays Bank plc v Various Claimants [2020]|An organisation was not vicariously liable for a genuinely independent contractor carrying on business on his own account.
Reynolds v Times Newspapers Ltd [2001]|Responsible journalism on a matter of public interest could receive qualified protection, a common-law approach later replaced by statute.
Lachaux v Independent Print Ltd [2019]|A defamation claimant must prove that publication caused or was likely to cause serious harm rather than relying only on the tendency of the words.
Derbyshire County Council v Times Newspapers Ltd [1993]|A governmental body cannot sue in defamation because open criticism of public administration must not be inhibited by such actions.
""",
    "Contract Law": r"""
Carlill v Carbolic Smoke Ball Co [1893]|A clear advertisement promising payment on performance can be a unilateral offer, accepted by carrying out its conditions without separate notice.
Pharmaceutical Society of Great Britain v Boots Cash Chemists [1953]|Goods displayed on self-service shelves are invitations to treat; the customer's offer is made at the checkout.
Fisher v Bell [1961]|Displaying goods in a shop window is ordinarily an invitation to treat rather than a contractual offer.
Partridge v Crittenden [1968]|A general advertisement for goods is normally an invitation to treat unless its wording shows a commitment to be bound.
Harvey v Facey [1893]|Supplying a lowest price in response to an inquiry does not by itself amount to an offer to sell.
Gibson v Manchester City Council [1979]|Language stating that a council may be prepared to sell lacked the commitment required for an offer.
Storer v Manchester City Council [1974]|An agreement was formed where the council's language and signed document objectively showed a present commitment despite remaining administration.
Blackpool and Fylde Aero Club Ltd v Blackpool BC [1990]|A tendering process may contain a collateral promise to consider a conforming bid submitted on time.
Hyde v Wrench [1840]|A counter-offer rejects the original offer, which cannot later be accepted unless renewed.
Stevenson, Jacques & Co v McLean [1880]|A request for information does not reject an offer when it does not propose different terms.
Butler Machine Tool Co Ltd v Ex-Cell-O Corp [1979]|In a battle of forms, agreement is found objectively from offer, counter-offer and acceptance, often on the terms of the last form accepted by conduct.
Felthouse v Bindley [1862]|An offeror cannot impose acceptance through the offeree's silence, even when the offeree privately intends to accept.
Brogden v Metropolitan Railway Co [1877]|A contract can arise by conduct where parties perform on the basis of a draft agreement despite no formal communication of acceptance.
Entores Ltd v Miles Far East Corp [1955]|Acceptance by an instantaneous communication normally takes effect when received, not when sent.
Brinkibon Ltd v Stahag Stahl [1983]|The time and place of an instantaneous acceptance depend on the parties' intentions, business practice and allocation of communication risk.
Adams v Lindsell [1818]|Where post is an authorised means, acceptance generally takes effect when the letter is properly posted.
Household Fire Insurance Co v Grant [1879]|The postal rule can bind an offeror even when the acceptance letter is lost and never arrives.
Holwell Securities Ltd v Hughes [1974]|Wording requiring notice to the offeror displaced the postal rule, so actual communication was necessary.
Byrne v Van Tienhoven [1880]|Revocation has no effect until communicated to the offeree, even if the withdrawal was posted earlier.
Dickinson v Dodds [1876]|Reliable information that the offeror has sold to another can indirectly communicate revocation before acceptance.
Errington v Errington and Woods [1952]|Once an offeree begins the requested performance of a unilateral offer, the offeror cannot ordinarily revoke while performance continues.
Daulia Ltd v Four Millbank Nominees Ltd [1978]|A unilateral offer carries an implied obligation not to prevent completion once the offeree has embarked on performance.
Currie v Misa [1875]|Consideration consists of a legally recognised benefit to one party or detriment undertaken by the other.
Thomas v Thomas [1842]|Consideration must have legal sufficiency but need not be economically adequate.
Chappell & Co Ltd v Nestlé Co Ltd [1960]|Items of trivial value can form part of consideration when the promisor requests them as the price of the promise.
Stilk v Myrick [1809]|Performing an existing contractual duty normally supplies no fresh consideration for an additional promise.
Hartley v Ponsonby [1857]|Performance that becomes substantially more onerous than the original contractual duty can constitute fresh consideration.
Williams v Roffey Bros & Nicholls (Contractors) Ltd [1991]|A promised practical benefit from timely performance may support an agreement to pay more, provided there is no economic duress or fraud.
Glasbrook Bros Ltd v Glamorgan CC [1925]|Police provided consideration where requested protection went beyond what their public duty required.
Pao On v Lau Yiu Long [1980]|An earlier act may support a later promise where it was requested, payment was understood, and the promise would have been enforceable if made in advance.
Re McArdle [1951]|Work completed voluntarily before a promise of payment is past consideration and cannot support that promise.
Lampleigh v Brathwait [1615]|A requested service followed by a promise of payment can be treated as one transaction where remuneration was understood.
Pinnel's Case [1602]|Part-payment of a debt on the due date is not ordinarily satisfaction of the whole without some fresh element.
Foakes v Beer [1884]|A creditor's unsupported promise to accept instalments in full settlement did not prevent recovery of the remaining interest.
Re Selectmove Ltd [1995]|The practical-benefit approach to promises to pay more does not displace the rule governing part-payment of debt.
D & C Builders Ltd v Rees [1966]|Promissory estoppel is unavailable where a debtor pressured a vulnerable creditor into accepting less.
Central London Property Trust Ltd v High Trees House Ltd [1947]|A clear promise intended to affect legal relations may suspend strict rights when relied upon, though estoppel generally operates as a shield.
Combe v Combe [1951]|Promissory estoppel does not create a new cause of action where no enforceable right otherwise exists.
Balfour v Balfour [1919]|Ordinary domestic arrangements between spouses living amicably are presumed not to be intended as legally binding.
Merritt v Merritt [1970]|An agreement between separated spouses, recorded in writing, was intended to have legal effect.
Jones v Padavatton [1969]|A family arrangement concerning study and maintenance lacked contractual intention in its circumstances.
Edwards v Skyways Ltd [1964]|Commercial promises are presumed legally intended, and clear evidence is required to rebut that presumption.
Rose & Frank Co v JR Crompton & Bros Ltd [1925]|An express honour clause can rebut contractual intention even within a commercial arrangement.
L'Estrange v F Graucob Ltd [1934]|A person signing a contractual document is generally bound by its terms in the absence of fraud, misrepresentation or another recognised vitiating factor.
Curtis v Chemical Cleaning & Dyeing Co [1951]|A party cannot rely on an exclusion clause whose effect was misrepresented when the contract was made.
Olley v Marlborough Court Ltd [1949]|A term displayed only after the contract was concluded was incorporated too late.
Thornton v Shoe Lane Parking Ltd [1971]|Onerous terms require especially clear notice before or at contracting, and an automated contract is formed when the machine accepts the customer's act.
Parker v South Eastern Railway Co [1877]|A term may be incorporated where reasonable notice is given, whether or not the recipient actually reads it.
Interfoto Picture Library Ltd v Stiletto Visual Programmes Ltd [1989]|A particularly burdensome term was not incorporated because it had not been brought fairly and prominently to the other party's attention.
Chapelton v Barry UDC [1940]|A ticket that reasonably appears to be only a receipt is not necessarily a contractual document carrying exclusion terms.
McCutcheon v David MacBrayne Ltd [1964]|Previous dealings incorporate a term only when they are sufficiently regular and consistent to justify that inference.
Photo Production Ltd v Securicor Transport Ltd [1980]|Exclusion clauses are interpreted by ordinary construction and statutory controls; there is no automatic rule invalidating them for a fundamental breach.
George Mitchell (Chesterhall) Ltd v Finney Lock Seeds Ltd [1983]|Reasonableness of a limitation clause depends on commercial realities including bargaining position, insurance and the parties' conduct.
Hong Kong Fir Shipping Co Ltd v Kawasaki Kisen Kaisha Ltd [1962]|For an innominate term, termination depends on whether the breach substantially deprives the innocent party of the contract's expected benefit.
Poussard v Spiers and Pond [1876]|Failure to perform an obligation central to an engagement amounted to breach of condition and justified termination.
Bettini v Gye [1876]|Breach of a preliminary rehearsal obligation was breach of warranty and supported damages but not termination.
Schuler AG v Wickman Machine Tool Sales Ltd [1974]|Calling a term a condition is relevant but not always conclusive where that reading would produce commercially unreasonable consequences.
Hadley v Baxendale [1854]|Contract damages cover losses arising ordinarily from the breach or from special circumstances communicated when the agreement was made.
Victoria Laundry (Windsor) Ltd v Newman Industries Ltd [1949]|Ordinary lost profits were recoverable from delayed machinery, but exceptional profits from unusual contracts were too remote without notice.
Koufos v C Czarnikow Ltd (The Heron II) [1969]|Contract loss is recoverable where, at formation, it was not unlikely to result from breach; the test is stricter than tort foreseeability.
Transfield Shipping Inc v Mercator Shipping Inc (The Achilleas) [2008]|Remoteness may turn on whether the party objectively assumed responsibility for the type of loss within the relevant commercial setting.
Ruxley Electronics and Construction Ltd v Forsyth [1996]|The cost of cure may be refused when wholly disproportionate, while a modest award may reflect lost amenity.
Robinson v Harman [1848]|Damages aim, so far as money can, to put the claimant in the position performance would have produced.
Anglia Television Ltd v Reed [1972]|A claimant may recover wasted expenditure reasonably incurred in reliance on the contract, including suitable pre-contract spending.
Smith v Hughes [1871]|Contractual agreement is judged objectively; an undisclosed mistaken assumption does not prevail over outward words and conduct.
Bell v Lever Bros Ltd [1932]|Common mistake makes a contract void only where the shared error is fundamental to the subject matter or identity of the bargain.
Great Peace Shipping Ltd v Tsavliris Salvage (International) Ltd [2002]|At common law, shared mistake voids a contract only when performance is impossible or the subject matter is essentially different; no separate equitable rescission doctrine survives.
Shogun Finance Ltd v Hudson [2003]|For a written distance transaction, identity was fundamental and construed from the document, rendering the agreement void for mistake.
Redgrave v Hurd [1881]|A representee may rescind after relying on a false statement even though checking the truth was possible.
Derry v Peek [1889]|Fraudulent misrepresentation requires a knowingly false statement, lack of honest belief, or recklessness as to truth.
Esso Petroleum Co Ltd v Mardon [1976]|A forecast made by a party with special expertise may carry contractual or negligent responsibility when reasonable care is absent.
Universe Tankships Inc of Monrovia v ITWF [1983]|Economic duress requires illegitimate pressure that causes the agreement and leaves no practical choice.
National Carriers Ltd v Panalpina (Northern) Ltd [1981]|Frustration can in principle apply to a lease, but a temporary interruption that leaves most of the term usable is insufficient.
Taylor v Caldwell [1863]|Destruction of an essential subject matter without fault discharged the contract because continued performance became impossible.
Davis Contractors Ltd v Fareham UDC [1956]|Unexpected expense or delay does not frustrate a contract unless the obligation becomes radically different from what was agreed.
Krell v Henry [1903]|A contract was frustrated when the shared foundation of hiring a room to view the coronation procession failed.
Tsakiroglou & Co Ltd v Noblee Thorl GmbH [1962]|Closure of the usual route did not frustrate a shipping contract where a longer but lawful route remained available.
Tweddle v Atkinson [1861]|A third party who supplied no consideration could not enforce a promise made for his benefit under the traditional privity rule.
Beswick v Beswick [1968]|A widow could not enforce a promise personally as a third party but, as administratrix, obtained specific performance for the estate.
Nisshin Shipping Co Ltd v Cleaves & Co Ltd [2003]|The Contracts (Rights of Third Parties) Act can permit an identified third party to enforce a term that purports to confer a benefit.
""",
    "Criminal Law": r"""
R v Woollin [1999]|A jury may find intention where death or serious injury was a virtual certainty from the defendant's act and the defendant appreciated that certainty.
R v Nedrick [1986]|Indirect intention should be approached through virtual certainty rather than a mere high probability of the prohibited result.
R v Cunningham [1957]|Subjective recklessness requires awareness of a risk and an unjustified decision to take it.
R v G [2003]|A person is reckless only if aware of a risk and, in the circumstances known, it is unreasonable to take that risk.
Ivey v Genting Casinos (UK) Ltd [2017]|Dishonesty is decided by finding the defendant's actual belief about the facts and then applying the objective standards of ordinary decent people.
R v Ghosh [1982]|The former dishonesty test combined ordinary standards with awareness of dishonesty; its second limb was later disapproved in Ivey.
R v Dudley and Stephens [1884]|Necessity is not a defence to intentionally killing an innocent person to preserve others.
R v White [1910]|A defendant who intended to poison his mother was not the factual cause of death because she died independently, but remained liable for attempt.
R v Blaue [1975]|The defendant must take the victim as found, including beliefs that lead the victim to refuse treatment.
R v Pagett [1983]|Reasonable defensive action by police did not break causation when the defendant used a hostage as a shield and prompted their response.
R v Cheshire [1991]|Negligent medical treatment breaks the chain only when so independent and potent that the defendant's contribution becomes insignificant.
R v Jordan [1956]|Palpably wrong medical treatment broke the chain where the original wound had largely healed and the treatment became the immediate cause of death.
R v Smith [1959]|A substantial and operating original wound remained a legal cause despite poor handling and medical treatment.
R v Malcherek and Steel [1981]|Switching off life support after lawful diagnosis of brain death did not break the causal chain from the defendants' attacks.
R v Kennedy (No 2) [2007]|A fully informed adult's voluntary self-injection ordinarily breaks the chain from the person who supplied the drug.
Environment Agency v Empress Car Co (Abertillery) Ltd [1999]|Ordinary third-party acts or natural events may remain part of the causal setting rather than breaking liability for a state of affairs created by the defendant.
R v Thabo Meli [1954]|A planned sequence may be treated as one transaction where the defendants formed murderous intent before the act that in fact caused death.
R v Church [1966]|A defendant may be liable where a series of acts forms one transaction and the initial unlawful violence is followed by disposal causing death.
Fagan v Metropolitan Police Commissioner [1969]|A continuing act can coincide with later-formed mens rea, making the offence complete when the defendant knowingly maintains the harmful state.
R v Miller [1983]|One who accidentally creates a dangerous situation and becomes aware of it must take reasonable steps to avert the danger.
Stone and Dobinson [1977]|Assuming care of a vulnerable person can create a duty to act, and gross failure may support manslaughter.
R v Pittwood [1902]|A contractual duty to operate a railway gate supplied the legal duty underlying liability for an omission.
R v Gibbins and Proctor [1918]|A parent's deliberate failure to feed a child can constitute murder where the duty, intent and resulting death are proved.
R v Larsonneur [1933]|A state-of-affairs offence was committed despite the defendant being brought into the country involuntarily by authorities.
Winzar v Chief Constable of Kent [1983]|A person found drunk on a highway could commit the statutory offence even though police had carried him there from a hospital.
Airedale NHS Trust v Bland [1993]|Lawful withdrawal of futile life-sustaining treatment was treated as an omission and could be authorised in the patient's best interests.
R v Howe [1987]|Duress is no defence to murder, whether the accused acts as principal or secondary party.
R v Gotts [1992]|Duress is unavailable to attempted murder because it would be anomalous to allow it where murder itself excludes the defence.
R v Hasan [2005]|Duress is denied where the defendant foresaw, or ought reasonably to have foreseen, exposure to coercion through voluntary criminal association.
R v Graham [1982]|Duress requires a reasonable belief in threats and asks whether a sober person of reasonable firmness sharing relevant characteristics would have yielded.
R v Bowen [1996]|Only characteristics affecting the gravity of a threat or ability to resist may inform the reasonable-firmness limb of duress.
DPP v Majewski [1977]|Voluntary intoxication is no defence to a basic-intent offence because becoming intoxicated supplies the necessary culpability.
R v Kingston [1995]|Involuntary intoxication does not excuse an offence if the defendant nevertheless formed the required mens rea.
R v Hardie [1985]|Taking a sedative for a calming purpose was not treated like reckless voluntary intoxication when its unexpected effect removed mens rea.
R v Quick [1973]|Hypoglycaemia caused by insulin may support automatism because it arises from an external factor.
R v Sullivan [1984]|An epileptic seizure stems from an internal condition and therefore falls under insanity rather than non-insane automatism.
M'Naghten's Case [1843]|Insanity requires a defect of reason from disease of the mind causing ignorance of the nature and quality of the act or that it was legally wrong.
R v Windle [1952]|For insanity, knowing an act was wrong meant knowing it was contrary to law, as the defendant's own words demonstrated.
R v Burgess [1991]|Sleepwalking caused by an internal disorder was classified as insanity rather than automatism.
R v Byrne [1960]|Abnormality of mental functioning can affect the ability to exercise self-control; the case shaped the modern diminished-responsibility doctrine.
R v Ahluwalia [1992]|A delayed response to prolonged abuse could not fit the old suddenness rule for provocation but might support diminished responsibility.
R v Thornton (No 2) [1996]|Evidence of battered-woman syndrome could be relevant to diminished responsibility and to assessing characteristics under the former provocation defence.
DPP v Camplin [1978]|Under the former provocation defence, the reasonable-person standard could reflect the defendant's age and sex when assessing the gravity of provocation and self-control.
Attorney General for Jersey v Holley [2005]|The former provocation defence used a uniform standard of self-control while relevant characteristics could affect the gravity of the provocation.
R v Clegg [1995]|Using excessive force in self-defence could not reduce murder to manslaughter under the law then applicable.
R v Gladstone Williams [1984]|Self-defence is assessed on facts as the defendant honestly believed them, even when that belief was mistaken.
Beckford v R [1988]|A person may use reasonable force in response to an honestly perceived imminent attack and need not wait to be struck.
R v Owino [1996]|Defensive force must be reasonable in the circumstances as the defendant honestly believed them to be.
R v Brown [1993]|Consent did not excuse actual bodily harm intentionally inflicted during sadomasochistic activity outside a recognised exception.
R v Wilson [1996]|Consensual branding between spouses was treated as analogous to tattooing and did not justify criminal intervention.
R v Dica [2004]|A person may consent to the risk of sexually transmitted infection, but knowing reckless transmission without informed consent can amount to an offence.
R v Clarence [1888]|A historical marital-transmission decision adopted a narrow view of consent and infliction that later authority rejected.
R v Ireland [1998]|Silent telephone calls can amount to an assault where they cause the victim to apprehend immediate unlawful violence.
R v Burstow [1998]|Psychiatric injury can be bodily harm, and infliction does not require a direct physical application of force.
R v Venna [1976]|Recklessness is sufficient mens rea for assault occasioning actual bodily harm.
R v Savage; DPP v Parmenter [1992]|Section 47 requires mens rea only for the assault or battery, while section 20 requires foresight of some physical harm.
R v Jogee [2016]|Secondary liability requires intentional assistance or encouragement; foresight is evidence of intent, not an independent rule of guilt.
R v Gnango [2011]|Participants in a planned exchange of gunfire could be liable for the death of an innocent bystander through joint principles and transferred malice.
R v Rahman [2008]|A secondary party may be liable for a collateral killing if the necessary intent is proved, even where the principal uses a different weapon or manner.
Attorney General's Reference (No 3 of 1994) [1998]|A defendant who injured a pregnant woman could be liable for manslaughter when the child was later born alive and died from those injuries, without transferred intent to a foetus.
""",
    "Land Law": r"""
Street v Mountford [1985]|An arrangement granting exclusive possession for a term at rent is ordinarily a tenancy regardless of the label chosen by the parties.
Antoniades v Villiers [1990]|Sham sharing clauses were disregarded where a couple in reality enjoyed exclusive possession of a small flat.
AG Securities v Vaughan [1990]|Separate agreements made at different times with occupiers who had no right to occupy collectively created licences rather than a joint tenancy.
Bruton v London & Quadrant Housing Trust [2000]|A contractual tenancy can exist between landlord and occupier even though the landlord lacks a proprietary estate from which to grant it.
Prudential Assurance Co Ltd v London Residuary Body [1992]|A lease must have a term certain at its outset; duration until land is needed for a purpose was uncertain.
Berrisford v Mexfield Housing Co-operative Ltd [2011]|An apparently uncertain periodic arrangement could take effect through the old rule converting it into a tenancy for life, now treated as a 90-year term.
Ashburn Anstalt v Arnold [1989]|Rent is not essential to a lease, but an agreement lacking exclusive possession and proprietary intention may remain a licence.
Stack v Dowden [2007]|For jointly owned family homes, equity normally follows the legal title unless the parties' whole course of conduct shows a different common intention.
Jones v Kernott [2011]|Where shared intentions about beneficial ownership later change, the court may infer or, if necessary, impute shares that are fair from the parties' dealings.
Lloyds Bank plc v Rosset [1991]|A common-intention constructive trust may arise from an express shared intention plus detriment or from direct contributions supporting an inferred intention.
Burns v Burns [1984]|Domestic work and household spending alone did not establish a beneficial share where there was no agreement or direct contribution to acquisition.
Oxley v Hiscock [2004]|Where parties intended shared ownership but fixed no proportions, the court assessed shares from their whole course of dealing.
Williams & Glyn's Bank Ltd v Boland [1981]|A beneficiary in actual occupation held an overriding interest binding a bank that took a mortgage over the registered home.
City of London Building Society v Flegg [1988]|A purchaser paying two trustees overreached beneficial interests into the proceeds, so actual occupation did not preserve priority against the mortgage.
Abbey National Building Society v Cann [1991]|Acquisition and mortgage formed one indivisible transaction, leaving no moment for the occupier's interest to gain priority over the lender.
National Provincial Bank Ltd v Ainsworth [1965]|A deserted wife's personal right to occupy lacked the certainty and proprietary character needed to bind third parties as an equitable interest.
Chhokar v Chhokar [1984]|A spouse temporarily absent to give birth remained in actual occupation where belongings and continuing residence connected her to the property.
Link Lending Ltd v Bustard [2010]|A person detained away from home may remain in actual occupation when absence is involuntary and continuing links show persistent residence.
Hodgson v Marks [1971]|A transfer obtained on an understanding that the transferor retained beneficial ownership gave rise to a resulting trust that bound a later disponee.
Midland Bank Trust Co Ltd v Green [1981]|A purchaser for money or money's worth can take free of an unregistered land charge even with actual knowledge of it.
Kingsnorth Finance Co Ltd v Tizard [1986]|A lender was fixed with notice of a wife's occupation where a proper inspection and inquiry would have revealed her equitable interest.
Hunt v Luck [1902]|A purchaser who discovers another person's occupation must inquire into that occupier's rights and is affected by what reasonable inquiry would reveal.
Bernstein of Leigh (Baron) v Skyviews & General Ltd [1978]|Land ownership extends only to such airspace as is reasonably necessary for ordinary use and enjoyment, not indefinitely upward.
Powell v McFarlane [1977]|Adverse possession requires factual possession and an intention, for the time being, to possess the land to the exclusion of the world.
JA Pye (Oxford) Ltd v Graham [2003]|Control of land combined with an intention to possess, not an intention to own, can establish adverse possession.
Wheeldon v Burrows [1879]|On sale of part, continuous and apparent quasi-easements necessary for reasonable enjoyment may pass to the buyer as implied grants.
Wright v Macadam [1949]|Section 62 can transform a prior permissive use into a legal easement on conveyance where statutory conditions are met.
Re Ellenborough Park [1956]|An easement requires dominant and servient land, accommodation of the dominant tenement, different owners or occupiers, and a right capable of grant.
Regency Villas Title Ltd v Diamond Resorts (Europe) Ltd [2018]|Rights to use recreational facilities can be easements if sufficiently definite and connected with normal enjoyment of the dominant land.
Pwllbach Colliery Co Ltd v Woodman [1915]|An easement of necessity arises only from strict necessity, while common intention depends on the purpose objectively shared at the grant.
Tulk v Moxhay [1848]|Equity may enforce a restrictive covenant against a successor who takes land with notice even though the burden does not run at common law.
Rhone v Stephens [1994]|The burden of a positive freehold covenant does not run merely because the successor enjoys the land; benefit and burden is confined to a genuine choice tied to the benefit.
Austerberry v Oldham Corp [1885]|The burden of a positive covenant does not run with freehold land at common law.
Halsall v Brizell [1957]|A successor who chooses to take a directly linked benefit may have to accept the corresponding burden of contributing to it.
Federated Homes Ltd v Mill Lodge Properties Ltd [1980]|A covenant's benefit may be statutorily annexed to each part of identified benefited land without express words addressing every parcel.
London County Council v Allen [1914]|The benefit of a restrictive covenant could not be annexed where the covenantee held no land capable of benefiting.
King v David Allen & Sons, Billposting Ltd [1916]|A purely contractual licence to display advertising did not bind a later purchaser of the land.
Binions v Evans [1972]|A purchaser who acquired property cheaply after expressly promising to respect an occupier's right held the property subject to a constructive trust.
Inwards v Baker [1965]|An owner who encouraged his son to build a home on the land could not later insist on strict title after the son relied on that assurance.
Ives (ER) Investment Ltd v High [1967]|A purchaser who took with the benefit of access arrangements and an express undertaking was bound in equity to respect the neighbour's right.
Crabb v Arun District Council [1976]|An owner who encouraged reliance on an expected access right could be estopped from denying it when the neighbour acted to his detriment.
Taylors Fashions Ltd v Liverpool Victoria Trustees Co Ltd [1982]|Proprietary estoppel turns on whether, in all the circumstances, it is unconscionable to depart from an encouraged assumption.
Walsh v Lonsdale [1882]|A specifically enforceable agreement for a lease is treated in equity as if the lease had been granted, subject to equitable terms.
Firstpost Homes Ltd v Johnson [1995]|Section 2 requires all expressly agreed terms of a land-sale contract to appear in one signed document or in exchanged counterparts.
Record v Bell [1991]|A land contract did not fail section 2 merely because an implied term was not written; the statute targets expressly agreed terms.
Target Holdings Ltd v Priestley [1999]|A signed composite document must contain the land contract's expressly agreed terms; connected paperwork cannot casually cure statutory omission.
Yaxley v Gotts [2000]|A constructive trust may give effect to an oral land arrangement where reliance makes denial unconscionable despite statutory formality.
Bannister v Bannister [1948]|A transferee who accepted land on an oral promise that the transferor could remain was prevented by constructive trust from insisting on absolute title.
Rochefoucauld v Boustead [1897]|Equity will not permit statutory writing requirements to be used as an instrument of fraud to deny an orally agreed trust of land.
Mortgage Corporation v Shaire [2001]|In resolving a trust-of-land dispute, the court weighs the statutory factors and is not confined to an automatic sale at a beneficiary's request.
""",
    "Equity & Trusts": r"""
Keech v Sandford [1726]|A trustee who obtained a lease renewal personally had to hold it for the trust; fiduciary profit rules apply strictly even where the trust itself could not renew.
Boardman v Phipps [1967]|Fiduciaries who used trust-derived information and opportunity to profit were accountable despite honesty and benefit to the trust, though skill could justify an allowance.
FHR European Ventures LLP v Cedar Capital Partners LLC [2014]|A bribe or secret commission received by an agent is held on constructive trust for the principal.
Regal (Hastings) Ltd v Gulliver [1942]|Directors must account for profits obtained through their fiduciary position even where the company itself could not exploit the opportunity.
Bray v Ford [1896]|A fiduciary must not place personal interest in conflict with duty or profit from the position without informed authorisation.
Knight v Knight [1840]|An express private trust requires certainty of intention, subject matter and objects.
McPhail v Doulton [1971]|A discretionary trust is conceptually certain if it can be said of any person whether that person is or is not within the beneficiary class.
Re Baden (No 2) [1973]|Judges offered different approaches to evidential and linguistic uncertainty when applying the is-or-is-not test to relatives and dependants.
IRC v Broadway Cottages Trust [1955]|The old complete-list test required every beneficiary of a fixed trust to be identifiable, distinguishing fixed from discretionary trusts.
Re Gulbenkian's Settlements [1970]|A fiduciary power is valid if it can be determined of any given individual whether that person falls within the described class.
Re Endacott [1960]|Non-charitable purpose trusts are generally void except for narrow anomalous categories that should not be extended.
Morice v Bishop of Durham [1805]|A private trust ordinarily needs identifiable beneficiaries capable of enforcing the trustees' obligations.
Re Astor's Settlement Trusts [1952]|Abstract non-charitable purposes lacking beneficiaries and enforceable standards did not create valid trusts.
Re Denley's Trust Deed [1969]|A purpose expressed for the direct or indirect benefit of ascertainable individuals may be valid because those people can enforce it.
Re Lipinski's Will Trusts [1976]|A gift to an association for a purpose benefiting its members could take effect where the members collectively could control how it was used.
Re Osoba [1979]|Words describing education and maintenance were construed as the motive for an absolute gift, avoiding an invalid purpose trust.
Re Andrew's Trust [1905]|A fund for children's education was exhausted in purpose, allowing the surplus to belong beneficially once that object had been fulfilled.
Paul v Constance [1977]|Repeated words and conduct showing that money was shared could manifest an immediate intention to create a trust without technical language.
Re Kayford Ltd [1975]|A company created a trust by segregating customer payments to protect them from its general insolvency.
Re London Wine Co (Shippers) Ltd [1986]|No trust arose over unsegregated bottles because tangible property had not been identified for particular customers.
Re Goldcorp Exchange Ltd [1995]|Customers lacked proprietary claims to unallocated bullion because the subject matter of each supposed trust was never segregated.
Hunter v Moss [1994]|A trust of a stated number of identical shares was sufficiently certain despite no segregation of particular shares.
Re Harvard Securities Ltd [1997]|A trust of part of a holding of identical intangible securities could be certain without earmarking individual units.
Re Barlow's Will Trusts [1979]|A direction allowing friends to buy paintings was upheld as a series of individual options using a workable evidential standard.
Saunders v Vautier [1841]|Adult beneficiaries who are together absolutely entitled may require trustees to transfer the property and terminate the trust early.
Westdeutsche Landesbank Girozentrale v Islington LBC [1996]|A resulting trust generally requires the recipient's conscience to be affected; mere receipt under a void transaction does not automatically create one.
Barclays Bank Ltd v Quistclose Investments Ltd [1970]|Money advanced solely for paying a dividend was held for that purpose, with a resulting beneficial interest when the purpose failed.
Twinsectra Ltd v Yardley [2002]|Restricted loan money was held on a Quistclose trust, and accessory liability required the state of mind then described by the court.
Vandervell v IRC [1967]|An oral direction transferring full legal and beneficial title in shares did not require signed disposition formalities, but an unexhausted option generated resulting-trust issues.
Re Vandervell's Trusts (No 2) [1974]|Once an option was exercised using trust money and beneficial arrangements were established, no automatic resulting trust remained for the settlor.
Grey v IRC [1960]|An oral direction by a beneficiary to trustees to hold an existing equitable interest for others was a disposition requiring signed writing.
Oughtred v IRC [1960]|A specifically enforceable oral agreement may create a constructive trust before formal transfer, though tax consequences can still engage statutory wording.
Milroy v Lord [1862]|Equity will not perfect an imperfect gift or reinterpret a failed transfer as a declaration of trust.
Re Rose [1952]|A gift is effective in equity when the donor has done everything required of that donor to transfer the property, despite later registration.
Pennington v Waine [2002]|An imperfect share transfer was treated as effective where it would have been unconscionable for the donor to withdraw in the particular circumstances.
T Choithram International SA v Pagarani [2001]|A donor who declared himself one of several charitable trustees could not retract the gift merely because formal transfer to all trustees was incomplete.
Strong v Bird [1874]|An intended immediate gift may be perfected when the intended recipient later becomes the donor's executor, if the intention continued until death.
Re Stewart [1908]|The Strong v Bird principle can apply where the recipient obtains letters of administration rather than being appointed executor.
Re Ralli's Will Trusts [1964]|Property that reaches trustees by an independent route may be held on the declared trust even though the settlor did not complete the intended transfer.
Pallant v Morgan [1953]|Where one bidder withdrew on a shared understanding about acquiring land, equity imposed a constructive trust when the other bidder obtained it.
Banner Homes Group plc v Luff Developments Ltd [2000]|A common-intention constructive trust may arise where one party acquires property after inducing another not to bid on the understanding of shared benefit.
Foskett v McKeown [2001]|Beneficiaries may trace misapplied trust money into substitute assets and claim a proportionate beneficial ownership rather than merely personal compensation.
Re Diplock [1948]|Personal and proprietary recovery of wrongly distributed estate assets is subject to equitable defences and tracing limits.
Ministry of Health v Simpson [1951]|Recipients of misapplied estate funds could face strict restitutionary claims even though they received innocently.
Royal Brunei Airlines Sdn Bhd v Tan [1995]|Dishonest assistance turns principally on the accessory's dishonest conduct; the trustee need not have acted dishonestly.
""",
    "Public Law": r"""
Entick v Carrington [1765]|Executive officials need legal authority for interference with private rights; the state cannot justify a search merely by pointing to public convenience.
Associated Provincial Picture Houses Ltd v Wednesbury Corp [1948]|A discretionary decision is unlawful if it lies beyond the range reasonably open to a lawful authority, alongside ordinary review for legal misdirection and irrelevant factors.
Council of Civil Service Unions v Minister for the Civil Service [1985]|Judicial review commonly addresses illegality, procedural unfairness and irrationality, while even prerogative powers may be reviewable depending on subject matter.
R (Miller) v Secretary of State for Exiting the European Union [2017]|Ministers could not use prerogative power to trigger EU withdrawal where doing so would alter domestic statutory rights without Parliament's authority.
R (Miller) v Prime Minister; Cherry v Advocate General for Scotland [2019]|Prorogation was unlawful because it frustrated Parliament's constitutional functions without reasonable justification.
Anisminic Ltd v Foreign Compensation Commission [1969]|A material error of law can make a purported determination legally invalid despite a statutory clause seeking to protect determinations from challenge.
R (Privacy International) v Investigatory Powers Tribunal [2019]|Clear language is needed before Parliament will be taken to exclude supervisory review for legal error, and even strong ouster wording may not protect a nullity.
Ridge v Baldwin [1964]|A public decision seriously affecting an office-holder was voidable where basic procedural fairness, including an opportunity to answer allegations, was denied.
Padfield v Minister of Agriculture, Fisheries and Food [1968]|A statutory discretion must be used to advance the policy and objects of the Act rather than to frustrate them.
R v Secretary of State for the Home Department, ex p Simms [2000]|Fundamental rights are not overridden by general or ambiguous statutory words; Parliament must confront such interference expressly.
R v Secretary of State for Transport, ex p Factortame Ltd (No 2) [1991]|UK courts could disapply conflicting national legislation within the field then governed by directly effective EU law.
Pepper v Hart [1993]|Clear ministerial statements may assist interpretation where legislation is ambiguous or obscure or produces absurdity, subject to defined safeguards.
Thoburn v Sunderland City Council [2002]|Constitutional statutes are not repealed by mere implication and require express words or an equally clear statutory intention.
Attorney General v De Keyser's Royal Hotel Ltd [1920]|Where statute covers a prerogative field, ministers must act under the statute and accept its conditions rather than rely on a parallel prerogative.
R v Secretary of State for the Home Department, ex p Fire Brigades Union [1995]|Ministers could not use prerogative arrangements to frustrate a statutory scheme whose commencement Parliament had entrusted to executive decision.
R (Bancoult) v Secretary of State for Foreign and Commonwealth Affairs (No 2) [2008]|Colonial prerogative legislation was reviewable, though the majority upheld the exclusion measure under the standards applied.
Laker Airways Ltd v Department of Trade [1977]|The prerogative could not lawfully be used to defeat rights and policy established by an existing statutory licensing scheme.
R v Ministry of Defence, ex p Smith [1996]|The court applied heightened scrutiny to a policy affecting intimate private life, while stopping short of substituting its own merits judgment.
R (Daly) v Secretary of State for the Home Department [2001]|A prison search policy was disproportionate because routine exclusion of prisoners from examination of legally privileged correspondence impaired rights more than necessary.
Huang v Secretary of State for the Home Department [2007]|Proportionality under human-rights law requires the court to decide for itself whether a fair balance was struck, not merely review for irrationality.
R (Begum) v Governors of Denbigh High School [2006]|The focus under qualified Convention rights is whether the outcome unjustifiably interfered with the right, not whether the decision-maker followed a prescribed checklist.
R (UNISON) v Lord Chancellor [2017]|Tribunal fees were unlawful because they effectively prevented access to justice, a constitutional right inherent in the rule of law.
R v Secretary of State for the Home Department, ex p Leech [1994]|A general statutory power could not authorise routine interference with prisoners' confidential legal correspondence.
R v Lord Chancellor, ex p Witham [1998]|Subordinate legislation setting unaffordable court fees was invalid because it denied effective access to the courts without clear parliamentary authority.
Jackson v Attorney General [2005]|The Hunting Act was validly enacted under the Parliament Acts, while several judges discussed deeper constitutional limits and the rule of law.
Pickin v British Railways Board [1974]|Courts will not investigate alleged procedural irregularity inside Parliament to challenge the validity of an enrolled Act.
Madzimbamuto v Lardner-Burke [1969]|Parliament retained legal power to legislate for Southern Rhodesia despite political understandings, illustrating orthodox legislative sovereignty.
Manuel v Attorney General [1983]|The courts could not question the validity of a UK Act restructuring Canada's constitutional arrangements once duly enacted.
AXA General Insurance Ltd v Lord Advocate [2011]|Acts of the Scottish Parliament are reviewable within statutory competence and potentially for exceptional rule-of-law defects, but not by ordinary Wednesbury review as if they were executive acts.
R (HS2 Action Alliance Ltd) v Secretary of State for Transport [2014]|Constitutional instruments may need reconciliation without assuming one automatically overrides another; fundamental constitutional principles informed the reading of EU obligations.
R (Evans) v Attorney General [2015]|An executive certificate could not override a judicial disclosure decision without the clear authority and justification demanded by rule-of-law principles.
R (Cart) v Upper Tribunal [2011]|Limited judicial review of the Upper Tribunal remained available for important errors, though Parliament later restricted this route.
O'Reilly v Mackman [1983]|Public-law challenges should normally use judicial review procedure rather than ordinary action where bypassing safeguards would be an abuse.
R v Panel on Take-overs and Mergers, ex p Datafin plc [1987]|A body exercising public regulatory power may be judicially reviewable despite having no statutory source.
R v Disciplinary Committee of the Jockey Club, ex p Aga Khan [1993]|A powerful private body's decisions were not reviewable where authority remained contractual rather than governmental in source and character.
R v Secretary of State for Foreign Affairs, ex p World Development Movement Ltd [1995]|A campaigning group had standing to challenge a major aid decision given the issue's importance, arguable illegality and absence of a better claimant.
R v North and East Devon Health Authority, ex p Coughlan [2001]|A clear promise inducing a substantive legitimate expectation may be enforced where departure would be so unfair as to amount to abuse of power.
R v Secretary of State for the Home Department, ex p Doody [1994]|Fairness may require reasons where a decision has grave effects and the affected person cannot otherwise make meaningful representations.
R (Anufrijeva) v Secretary of State for the Home Department [2003]|An adverse administrative decision generally has no legal effect until communicated to the person affected.
R (A) v Secretary of State for the Home Department [2004]|Indefinite detention of foreign terror suspects was disproportionate and discriminatory, leading to a declaration of incompatibility.
""",
}


SLUGS = {
    "Tort Law": "tort",
    "Contract Law": "contract",
    "Criminal Law": "criminal",
    "Land Law": "land",
    "Equity & Trusts": "equity",
    "Public Law": "public",
}

EXPECTED_COUNTS = {
    "Tort Law": 70,
    "Contract Law": 80,
    "Criminal Law": 60,
    "Land Law": 50,
    "Equity & Trusts": 45,
    "Public Law": 40,
}


def parse_rows(raw: str) -> list[tuple[str, str]]:
    rows: list[tuple[str, str]] = []
    for line in raw.strip().splitlines():
        title, separator, precedent = line.partition("|")
        if not separator:
            raise ValueError(f"Malformed case row: {line!r}")
        rows.append((title.strip(), precedent.strip()))
    return rows


def fun_fact(title: str, subject: str) -> str:
    year_match = re.search(r"\[(\d{4})\]", title)
    year = year_match.group(1) if year_match else "an early period"
    short_subject = {
        "Tort Law": "tort",
        "Contract Law": "contract",
        "Criminal Law": "criminal law",
        "Land Law": "land law",
        "Equity & Trusts": "equity",
        "Public Law": "public law",
    }[subject]
    return f"This {year} decision remains a familiar {short_subject} teaching authority."


def build_cases() -> list[dict[str, object]]:
    parsed = {subject: parse_rows(raw) for subject, raw in RAW_CASES.items()}

    # Required safeguards live in the generator, not only in the generated file.
    for subject, expected in EXPECTED_COUNTS.items():
        assert len(parsed[subject]) == expected, (
            f"{subject}: expected {expected}, found {len(parsed[subject])}"
        )
    all_titles = [title for rows in parsed.values() for title, _ in rows]
    assert len(all_titles) == 345
    assert len(set(all_titles)) == 345, "Case names must be globally unique"

    cases: list[dict[str, object]] = []
    for subject in EXPECTED_COUNTS:
        rows = parsed[subject]
        titles = [title for title, _ in rows]
        count = len(rows)
        for index, (correct, precedent) in enumerate(rows, start=1):
            # Fixed, widely separated offsets make deterministic same-subject
            # distractors while avoiding the answer and each other.
            offsets = (7, count // 2, count - 5)
            distractors: list[str] = []
            for offset in offsets:
                candidate = titles[(index - 1 + offset) % count]
                if candidate != correct and candidate not in distractors:
                    distractors.append(candidate)
            if len(distractors) < 3:
                for candidate in titles:
                    if candidate != correct and candidate not in distractors:
                        distractors.append(candidate)
                    if len(distractors) == 3:
                        break

            # Rotate the answer position so it is not predictably first.
            options = distractors.copy()
            options.insert((index - 1) % 4, correct)
            assert len(options) == 4
            assert len(set(options)) == 4
            assert correct in options

            cases.append(
                {
                    "id": f"{SLUGS[subject]}-{index:02d}",
                    "subject": subject,
                    "precedent": precedent,
                    "correct": correct,
                    "options": options,
                    "fun_fact": fun_fact(correct, subject),
                }
            )

    assert len(cases) == 345
    assert len({case["id"] for case in cases}) == 345
    for subject, expected in EXPECTED_COUNTS.items():
        assert sum(case["subject"] == subject for case in cases) == expected
    return cases


def main() -> None:
    project_root = Path(__file__).resolve().parent.parent
    output_path = project_root / "js" / "cases.js"
    cases_json = json.dumps(build_cases(), ensure_ascii=False, indent=2)
    output_path.write_text(
        SUBJECTS_BLOCK + "const CASES = " + cases_json + ";\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
