/* CASE CLOSED — paraphrased public-record case law for UK LLB revision.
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

const CASES = [
  {
    "id": "tort-01",
    "subject": "Tort Law",
    "precedent": "A manufacturer may owe the ultimate consumer a duty to take reasonable care where harm from a defect is reasonably foreseeable and the parties are sufficiently proximate.",
    "correct": "Donoghue v Stevenson [1932]",
    "options": [
      "Donoghue v Stevenson [1932]",
      "Smith v Eric S Bush [1990]",
      "Gregg v Scott [2005]",
      "Various Claimants v Catholic Child Welfare Society [2012]"
    ],
    "fun_fact": "This 1932 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-02",
    "subject": "Tort Law",
    "precedent": "In a novel duty situation, foreseeability and proximity must be accompanied by it being fair, just and reasonable to impose a duty.",
    "correct": "Caparo Industries plc v Dickman [1990]",
    "options": [
      "Home Office v Dorset Yacht Co Ltd [1970]",
      "Caparo Industries plc v Dickman [1990]",
      "Hotson v East Berkshire Area Health Authority [1987]",
      "Barclays Bank plc v Various Claimants [2020]"
    ],
    "fun_fact": "This 1990 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-03",
    "subject": "Tort Law",
    "precedent": "Ordinary negligence principles apply to positive acts by public authorities; Caparo is not a universal checklist for every established duty category.",
    "correct": "Robinson v Chief Constable of West Yorkshire Police [2018]",
    "options": [
      "Hill v Chief Constable of West Yorkshire [1989]",
      "The Wagon Mound (No 1) [1961]",
      "Robinson v Chief Constable of West Yorkshire Police [2018]",
      "Reynolds v Times Newspapers Ltd [2001]"
    ],
    "fun_fact": "This 2018 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-04",
    "subject": "Tort Law",
    "precedent": "The cost of repairing a dangerously defective building is generally pure economic loss and is not recoverable in ordinary negligence.",
    "correct": "Murphy v Brentwood District Council [1991]",
    "options": [
      "Michael v Chief Constable of South Wales Police [2015]",
      "Hughes v Lord Advocate [1963]",
      "Lachaux v Independent Print Ltd [2019]",
      "Murphy v Brentwood District Council [1991]"
    ],
    "fun_fact": "This 1991 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-05",
    "subject": "Tort Law",
    "precedent": "A careless statement can generate liability for pure economic loss where responsibility is assumed and reasonable reliance follows, although an effective disclaimer may prevent liability.",
    "correct": "Hedley Byrne & Co Ltd v Heller & Partners Ltd [1964]",
    "options": [
      "Hedley Byrne & Co Ltd v Heller & Partners Ltd [1964]",
      "Poole Borough Council v GN [2019]",
      "Smith v Leech Brain & Co Ltd [1962]",
      "Derbyshire County Council v Times Newspapers Ltd [1993]"
    ],
    "fun_fact": "This 1964 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-06",
    "subject": "Tort Law",
    "precedent": "An employer who supplies a reference may owe its former employee a duty to take reasonable care in preparing it.",
    "correct": "Spring v Guardian Assurance plc [1994]",
    "options": [
      "Stovin v Wise [1996]",
      "Spring v Guardian Assurance plc [1994]",
      "Corr v IBC Vehicles Ltd [2008]",
      "Donoghue v Stevenson [1932]"
    ],
    "fun_fact": "This 1994 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-07",
    "subject": "Tort Law",
    "precedent": "A solicitor may owe disappointed intended beneficiaries a duty where negligent delay defeats the testator's instruction and otherwise leaves a gap in legal protection.",
    "correct": "White v Jones [1995]",
    "options": [
      "Kent v Griffiths [2001]",
      "Knightley v Johns [1982]",
      "White v Jones [1995]",
      "Caparo Industries plc v Dickman [1990]"
    ],
    "fun_fact": "This 1995 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-08",
    "subject": "Tort Law",
    "precedent": "A house buyer could reasonably rely on a surveyor's valuation, and a standard disclaimer was unreasonable under statutory controls.",
    "correct": "Smith v Eric S Bush [1990]",
    "options": [
      "Alcock v Chief Constable of South Yorkshire Police [1992]",
      "Scott v Shepherd [1773]",
      "Robinson v Chief Constable of West Yorkshire Police [2018]",
      "Smith v Eric S Bush [1990]"
    ],
    "fun_fact": "This 1990 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-09",
    "subject": "Tort Law",
    "precedent": "Those controlling young offenders could owe a duty to prevent foreseeable damage caused when the offenders escaped through negligent supervision.",
    "correct": "Home Office v Dorset Yacht Co Ltd [1970]",
    "options": [
      "Home Office v Dorset Yacht Co Ltd [1970]",
      "Page v Smith [1996]",
      "Rylands v Fletcher [1868]",
      "Murphy v Brentwood District Council [1991]"
    ],
    "fun_fact": "This 1970 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-10",
    "subject": "Tort Law",
    "precedent": "The police did not owe an individual victim a duty over the investigation of an unidentified serial offender, reflecting both lack of proximity and policy concerns then applied.",
    "correct": "Hill v Chief Constable of West Yorkshire [1989]",
    "options": [
      "McLoughlin v O'Brian [1983]",
      "Hill v Chief Constable of West Yorkshire [1989]",
      "Transco plc v Stockport MBC [2003]",
      "Hedley Byrne & Co Ltd v Heller & Partners Ltd [1964]"
    ],
    "fun_fact": "This 1989 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-11",
    "subject": "Tort Law",
    "precedent": "A public authority is generally not liable merely for failing to protect a person from a third party unless an established exception, such as assumption of responsibility, applies.",
    "correct": "Michael v Chief Constable of South Wales Police [2015]",
    "options": [
      "White v Chief Constable of South Yorkshire Police [1999]",
      "Cambridge Water Co v Eastern Counties Leather plc [1994]",
      "Michael v Chief Constable of South Wales Police [2015]",
      "Spring v Guardian Assurance plc [1994]"
    ],
    "fun_fact": "This 2015 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-12",
    "subject": "Tort Law",
    "precedent": "Statutory child-protection functions do not by themselves create a private-law duty to prevent harm by third parties; ordinary negligence principles still govern.",
    "correct": "Poole Borough Council v GN [2019]",
    "options": [
      "McFarlane v EE Caledonia Ltd [1994]",
      "Read v J Lyons & Co Ltd [1947]",
      "White v Jones [1995]",
      "Poole Borough Council v GN [2019]"
    ],
    "fun_fact": "This 2019 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-13",
    "subject": "Tort Law",
    "precedent": "Liability for a pure omission is exceptional, and the existence of a statutory power does not normally create a common-law duty to exercise it.",
    "correct": "Stovin v Wise [1996]",
    "options": [
      "Stovin v Wise [1996]",
      "Bolton v Stone [1951]",
      "Hunter v Canary Wharf Ltd [1997]",
      "Smith v Eric S Bush [1990]"
    ],
    "fun_fact": "This 1996 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-14",
    "subject": "Tort Law",
    "precedent": "Once an ambulance service accepted an emergency call, an unjustified delay could breach an assumed duty to the identified patient.",
    "correct": "Kent v Griffiths [2001]",
    "options": [
      "Paris v Stepney Borough Council [1951]",
      "Kent v Griffiths [2001]",
      "Fearn v Board of Trustees of the Tate Gallery [2023]",
      "Home Office v Dorset Yacht Co Ltd [1970]"
    ],
    "fun_fact": "This 2001 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-15",
    "subject": "Tort Law",
    "precedent": "Secondary victims claiming psychiatric injury must satisfy controls including close ties, proximity in time and space, direct perception, and a sudden shocking event.",
    "correct": "Alcock v Chief Constable of South Yorkshire Police [1992]",
    "options": [
      "Watt v Hertfordshire County Council [1954]",
      "Sturges v Bridgman [1879]",
      "Alcock v Chief Constable of South Yorkshire Police [1992]",
      "Hill v Chief Constable of West Yorkshire [1989]"
    ],
    "fun_fact": "This 1992 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-16",
    "subject": "Tort Law",
    "precedent": "A primary victim within the range of foreseeable physical injury may recover for psychiatric injury even when that psychiatric outcome was not itself foreseeable.",
    "correct": "Page v Smith [1996]",
    "options": [
      "Latimer v AEC Ltd [1953]",
      "Coventry v Lawrence [2014]",
      "Michael v Chief Constable of South Wales Police [2015]",
      "Page v Smith [1996]"
    ],
    "fun_fact": "This 1996 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-17",
    "subject": "Tort Law",
    "precedent": "A mother who encountered the immediate aftermath of a road accident could recover for psychiatric injury despite not witnessing the collision itself.",
    "correct": "McLoughlin v O'Brian [1983]",
    "options": [
      "McLoughlin v O'Brian [1983]",
      "Nettleship v Weston [1971]",
      "Sedleigh-Denfield v O'Callaghan [1940]",
      "Poole Borough Council v GN [2019]"
    ],
    "fun_fact": "This 1983 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-18",
    "subject": "Tort Law",
    "precedent": "Rescuers and employees receive no special route to psychiatric-harm damages and must qualify under the ordinary primary- or secondary-victim rules.",
    "correct": "White v Chief Constable of South Yorkshire Police [1999]",
    "options": [
      "Mullin v Richards [1998]",
      "White v Chief Constable of South Yorkshire Police [1999]",
      "Leakey v National Trust [1980]",
      "Stovin v Wise [1996]"
    ],
    "fun_fact": "This 1999 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-19",
    "subject": "Tort Law",
    "precedent": "A person who feared for others from a safe distance was neither a primary victim nor sufficiently connected to recover as a secondary victim.",
    "correct": "McFarlane v EE Caledonia Ltd [1994]",
    "options": [
      "Bolam v Friern Hospital Management Committee [1957]",
      "Wilkinson v Downton [1897]",
      "McFarlane v EE Caledonia Ltd [1994]",
      "Kent v Griffiths [2001]"
    ],
    "fun_fact": "This 1994 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-20",
    "subject": "Tort Law",
    "precedent": "A very small likelihood of cricket balls escaping the ground meant reasonable care did not require further precautions.",
    "correct": "Bolton v Stone [1951]",
    "options": [
      "Bolitho v City and Hackney Health Authority [1998]",
      "Bird v Jones [1845]",
      "Alcock v Chief Constable of South Yorkshire Police [1992]",
      "Bolton v Stone [1951]"
    ],
    "fun_fact": "This 1951 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-21",
    "subject": "Tort Law",
    "precedent": "The seriousness of possible injury to a one-eyed worker made eye protection a reasonable precaution even if the chance of an accident was modest.",
    "correct": "Paris v Stepney Borough Council [1951]",
    "options": [
      "Paris v Stepney Borough Council [1951]",
      "Montgomery v Lanarkshire Health Board [2015]",
      "Collins v Wilcock [1984]",
      "Page v Smith [1996]"
    ],
    "fun_fact": "This 1951 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-22",
    "subject": "Tort Law",
    "precedent": "The social value and urgency of a rescue can justify taking a risk that would be unreasonable in routine circumstances.",
    "correct": "Watt v Hertfordshire County Council [1954]",
    "options": [
      "Chester v Afshar [2004]",
      "Watt v Hertfordshire County Council [1954]",
      "Letang v Cooper [1965]",
      "McLoughlin v O'Brian [1983]"
    ],
    "fun_fact": "This 1954 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-23",
    "subject": "Tort Law",
    "precedent": "Reasonable care required proportionate precautions, not closing an entire factory after practical measures had reduced an exceptional slipping risk.",
    "correct": "Latimer v AEC Ltd [1953]",
    "options": [
      "Barnett v Chelsea and Kensington Hospital Management Committee [1969]",
      "Tomlinson v Congleton Borough Council [2003]",
      "Latimer v AEC Ltd [1953]",
      "White v Chief Constable of South Yorkshire Police [1999]"
    ],
    "fun_fact": "This 1953 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-24",
    "subject": "Tort Law",
    "precedent": "A learner driver is judged by the objective standard of a reasonably competent driver, not by a lower standard based on inexperience.",
    "correct": "Nettleship v Weston [1971]",
    "options": [
      "Bonnington Castings Ltd v Wardlaw [1956]",
      "Wheat v E Lacon & Co Ltd [1966]",
      "McFarlane v EE Caledonia Ltd [1994]",
      "Nettleship v Weston [1971]"
    ],
    "fun_fact": "This 1971 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-25",
    "subject": "Tort Law",
    "precedent": "A child's conduct is measured against the reasonable child of the same age rather than the adult standard.",
    "correct": "Mullin v Richards [1998]",
    "options": [
      "Mullin v Richards [1998]",
      "McGhee v National Coal Board [1973]",
      "British Railways Board v Herrington [1972]",
      "Bolton v Stone [1951]"
    ],
    "fun_fact": "This 1998 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-26",
    "subject": "Tort Law",
    "precedent": "A clinician is ordinarily not negligent when acting in accordance with a responsible body of professional practice.",
    "correct": "Bolam v Friern Hospital Management Committee [1957]",
    "options": [
      "Fairchild v Glenhaven Funeral Services Ltd [2002]",
      "Bolam v Friern Hospital Management Committee [1957]",
      "Jolley v Sutton LBC [2000]",
      "Paris v Stepney Borough Council [1951]"
    ],
    "fun_fact": "This 1957 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-27",
    "subject": "Tort Law",
    "precedent": "Professional opinion must withstand logical analysis; a court need not accept a body of practice that cannot rationally justify the risks taken.",
    "correct": "Bolitho v City and Hackney Health Authority [1998]",
    "options": [
      "Barker v Corus UK Ltd [2006]",
      "Lister v Hesley Hall Ltd [2001]",
      "Bolitho v City and Hackney Health Authority [1998]",
      "Watt v Hertfordshire County Council [1954]"
    ],
    "fun_fact": "This 1998 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-28",
    "subject": "Tort Law",
    "precedent": "A doctor must take reasonable care to explain material risks and reasonable alternatives, judged with attention to the particular patient's concerns.",
    "correct": "Montgomery v Lanarkshire Health Board [2015]",
    "options": [
      "Sienkiewicz v Greif (UK) Ltd [2011]",
      "Mohamud v WM Morrison Supermarkets plc [2016]",
      "Latimer v AEC Ltd [1953]",
      "Montgomery v Lanarkshire Health Board [2015]"
    ],
    "fun_fact": "This 2015 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-29",
    "subject": "Tort Law",
    "precedent": "Where a surgeon failed to warn of a small inherent risk that then occurred, the court treated the warning duty as supporting recovery despite unusual causation difficulties.",
    "correct": "Chester v Afshar [2004]",
    "options": [
      "Chester v Afshar [2004]",
      "Gregg v Scott [2005]",
      "Cox v Ministry of Justice [2016]",
      "Nettleship v Weston [1971]"
    ],
    "fun_fact": "This 2004 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-30",
    "subject": "Tort Law",
    "precedent": "Negligent medical delay caused no liability because the patient would have died from poisoning even with proper treatment.",
    "correct": "Barnett v Chelsea and Kensington Hospital Management Committee [1969]",
    "options": [
      "Hotson v East Berkshire Area Health Authority [1987]",
      "Barnett v Chelsea and Kensington Hospital Management Committee [1969]",
      "Armes v Nottinghamshire County Council [2017]",
      "Mullin v Richards [1998]"
    ],
    "fun_fact": "This 1969 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-31",
    "subject": "Tort Law",
    "precedent": "The claimant succeeds where the defendant's tortious exposure made a material contribution to an indivisible disease.",
    "correct": "Bonnington Castings Ltd v Wardlaw [1956]",
    "options": [
      "The Wagon Mound (No 1) [1961]",
      "Various Claimants v Catholic Child Welfare Society [2012]",
      "Bonnington Castings Ltd v Wardlaw [1956]",
      "Bolam v Friern Hospital Management Committee [1957]"
    ],
    "fun_fact": "This 1956 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-32",
    "subject": "Tort Law",
    "precedent": "A failure to provide washing facilities materially increased the risk of dermatitis and supported an inference connecting the breach with the disease.",
    "correct": "McGhee v National Coal Board [1973]",
    "options": [
      "Hughes v Lord Advocate [1963]",
      "Barclays Bank plc v Various Claimants [2020]",
      "Bolitho v City and Hackney Health Authority [1998]",
      "McGhee v National Coal Board [1973]"
    ],
    "fun_fact": "This 1973 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-33",
    "subject": "Tort Law",
    "precedent": "Where several employers wrongfully exposed a worker to asbestos and science could not identify the causal source, materially increasing the risk could establish liability.",
    "correct": "Fairchild v Glenhaven Funeral Services Ltd [2002]",
    "options": [
      "Fairchild v Glenhaven Funeral Services Ltd [2002]",
      "Smith v Leech Brain & Co Ltd [1962]",
      "Reynolds v Times Newspapers Ltd [2001]",
      "Montgomery v Lanarkshire Health Board [2015]"
    ],
    "fun_fact": "This 2002 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-34",
    "subject": "Tort Law",
    "precedent": "For mesothelioma risk, responsibility was apportioned by each defendant's contribution to the risk, a result later modified for employee claims by legislation.",
    "correct": "Barker v Corus UK Ltd [2006]",
    "options": [
      "Corr v IBC Vehicles Ltd [2008]",
      "Barker v Corus UK Ltd [2006]",
      "Lachaux v Independent Print Ltd [2019]",
      "Chester v Afshar [2004]"
    ],
    "fun_fact": "This 2006 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-35",
    "subject": "Tort Law",
    "precedent": "The Fairchild material-increase-in-risk approach can apply even where only one tortious source competes with environmental exposure.",
    "correct": "Sienkiewicz v Greif (UK) Ltd [2011]",
    "options": [
      "Knightley v Johns [1982]",
      "Derbyshire County Council v Times Newspapers Ltd [1993]",
      "Sienkiewicz v Greif (UK) Ltd [2011]",
      "Barnett v Chelsea and Kensington Hospital Management Committee [1969]"
    ],
    "fun_fact": "This 2011 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-36",
    "subject": "Tort Law",
    "precedent": "English negligence law generally does not award damages merely for reducing a patient's chance of recovery when probable factual causation is not shown.",
    "correct": "Gregg v Scott [2005]",
    "options": [
      "Scott v Shepherd [1773]",
      "Donoghue v Stevenson [1932]",
      "Bonnington Castings Ltd v Wardlaw [1956]",
      "Gregg v Scott [2005]"
    ],
    "fun_fact": "This 2005 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-37",
    "subject": "Tort Law",
    "precedent": "No recovery followed where the injury's disabling outcome was probably already inevitable before the negligent treatment.",
    "correct": "Hotson v East Berkshire Area Health Authority [1987]",
    "options": [
      "Hotson v East Berkshire Area Health Authority [1987]",
      "Rylands v Fletcher [1868]",
      "Caparo Industries plc v Dickman [1990]",
      "McGhee v National Coal Board [1973]"
    ],
    "fun_fact": "This 1987 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-38",
    "subject": "Tort Law",
    "precedent": "Damage is too remote unless harm of the relevant kind was reasonably foreseeable at the time of breach.",
    "correct": "The Wagon Mound (No 1) [1961]",
    "options": [
      "Transco plc v Stockport MBC [2003]",
      "The Wagon Mound (No 1) [1961]",
      "Robinson v Chief Constable of West Yorkshire Police [2018]",
      "Fairchild v Glenhaven Funeral Services Ltd [2002]"
    ],
    "fun_fact": "This 1961 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-39",
    "subject": "Tort Law",
    "precedent": "The precise sequence of events need not be foreseeable when the claimant suffers the same general type of injury as the foreseeable risk.",
    "correct": "Hughes v Lord Advocate [1963]",
    "options": [
      "Cambridge Water Co v Eastern Counties Leather plc [1994]",
      "Murphy v Brentwood District Council [1991]",
      "Hughes v Lord Advocate [1963]",
      "Barker v Corus UK Ltd [2006]"
    ],
    "fun_fact": "This 1963 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-40",
    "subject": "Tort Law",
    "precedent": "A defendant takes the victim as found and is liable when a foreseeable minor injury triggers unexpectedly grave consequences due to vulnerability.",
    "correct": "Smith v Leech Brain & Co Ltd [1962]",
    "options": [
      "Read v J Lyons & Co Ltd [1947]",
      "Hedley Byrne & Co Ltd v Heller & Partners Ltd [1964]",
      "Sienkiewicz v Greif (UK) Ltd [2011]",
      "Smith v Leech Brain & Co Ltd [1962]"
    ],
    "fun_fact": "This 1962 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-41",
    "subject": "Tort Law",
    "precedent": "Suicide caused by severe depression following a workplace injury was not necessarily a new intervening act where it flowed from the original wrong.",
    "correct": "Corr v IBC Vehicles Ltd [2008]",
    "options": [
      "Corr v IBC Vehicles Ltd [2008]",
      "Hunter v Canary Wharf Ltd [1997]",
      "Spring v Guardian Assurance plc [1994]",
      "Gregg v Scott [2005]"
    ],
    "fun_fact": "This 2008 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-42",
    "subject": "Tort Law",
    "precedent": "A senior officer's negligent instruction created a fresh and independent danger that broke the chain from the original road accident.",
    "correct": "Knightley v Johns [1982]",
    "options": [
      "Fearn v Board of Trustees of the Tate Gallery [2023]",
      "Knightley v Johns [1982]",
      "White v Jones [1995]",
      "Hotson v East Berkshire Area Health Authority [1987]"
    ],
    "fun_fact": "This 1982 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-43",
    "subject": "Tort Law",
    "precedent": "A dangerous object repeatedly thrown in instinctive self-preservation remained attributable to the person who first introduced it.",
    "correct": "Scott v Shepherd [1773]",
    "options": [
      "Sturges v Bridgman [1879]",
      "Smith v Eric S Bush [1990]",
      "Scott v Shepherd [1773]",
      "The Wagon Mound (No 1) [1961]"
    ],
    "fun_fact": "This 1773 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-44",
    "subject": "Tort Law",
    "precedent": "A person who makes an extraordinary use of land and brings onto it something likely to cause mischief may be strictly liable when it escapes.",
    "correct": "Rylands v Fletcher [1868]",
    "options": [
      "Coventry v Lawrence [2014]",
      "Home Office v Dorset Yacht Co Ltd [1970]",
      "Hughes v Lord Advocate [1963]",
      "Rylands v Fletcher [1868]"
    ],
    "fun_fact": "This 1868 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-45",
    "subject": "Tort Law",
    "precedent": "Rylands liability is confined to exceptionally hazardous, non-ordinary uses of land and requires an escape from the defendant's control.",
    "correct": "Transco plc v Stockport MBC [2003]",
    "options": [
      "Transco plc v Stockport MBC [2003]",
      "Sedleigh-Denfield v O'Callaghan [1940]",
      "Hill v Chief Constable of West Yorkshire [1989]",
      "Smith v Leech Brain & Co Ltd [1962]"
    ],
    "fun_fact": "This 2003 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-46",
    "subject": "Tort Law",
    "precedent": "Foreseeability of the relevant type of damage is required for liability under Rylands and in nuisance.",
    "correct": "Cambridge Water Co v Eastern Counties Leather plc [1994]",
    "options": [
      "Leakey v National Trust [1980]",
      "Cambridge Water Co v Eastern Counties Leather plc [1994]",
      "Michael v Chief Constable of South Wales Police [2015]",
      "Corr v IBC Vehicles Ltd [2008]"
    ],
    "fun_fact": "This 1994 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-47",
    "subject": "Tort Law",
    "precedent": "Rylands did not apply where an explosion injured the claimant on the defendant's premises because nothing escaped from the land.",
    "correct": "Read v J Lyons & Co Ltd [1947]",
    "options": [
      "Wilkinson v Downton [1897]",
      "Poole Borough Council v GN [2019]",
      "Read v J Lyons & Co Ltd [1947]",
      "Knightley v Johns [1982]"
    ],
    "fun_fact": "This 1947 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-48",
    "subject": "Tort Law",
    "precedent": "Private nuisance protects interests in land, so a claimant generally needs a proprietary interest and cannot complain merely of blocked television reception.",
    "correct": "Hunter v Canary Wharf Ltd [1997]",
    "options": [
      "Bird v Jones [1845]",
      "Stovin v Wise [1996]",
      "Scott v Shepherd [1773]",
      "Hunter v Canary Wharf Ltd [1997]"
    ],
    "fun_fact": "This 1997 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-49",
    "subject": "Tort Law",
    "precedent": "Intense visual intrusion from a viewing platform can amount to nuisance where it substantially interferes with ordinary use and enjoyment of a home.",
    "correct": "Fearn v Board of Trustees of the Tate Gallery [2023]",
    "options": [
      "Fearn v Board of Trustees of the Tate Gallery [2023]",
      "Collins v Wilcock [1984]",
      "Kent v Griffiths [2001]",
      "Rylands v Fletcher [1868]"
    ],
    "fun_fact": "This 2023 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-50",
    "subject": "Tort Law",
    "precedent": "A long-running activity does not become lawful merely because the claimant later develops neighbouring land; coming to the nuisance is no defence.",
    "correct": "Sturges v Bridgman [1879]",
    "options": [
      "Letang v Cooper [1965]",
      "Sturges v Bridgman [1879]",
      "Alcock v Chief Constable of South Yorkshire Police [1992]",
      "Transco plc v Stockport MBC [2003]"
    ],
    "fun_fact": "This 1879 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-51",
    "subject": "Tort Law",
    "precedent": "Planning permission does not itself authorise a nuisance, though the character of the locality and the remedy remain fact-sensitive.",
    "correct": "Coventry v Lawrence [2014]",
    "options": [
      "Tomlinson v Congleton Borough Council [2003]",
      "Page v Smith [1996]",
      "Coventry v Lawrence [2014]",
      "Cambridge Water Co v Eastern Counties Leather plc [1994]"
    ],
    "fun_fact": "This 2014 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-52",
    "subject": "Tort Law",
    "precedent": "An occupier who knows of and adopts or continues a nuisance created by another may become liable for it.",
    "correct": "Sedleigh-Denfield v O'Callaghan [1940]",
    "options": [
      "Wheat v E Lacon & Co Ltd [1966]",
      "McLoughlin v O'Brian [1983]",
      "Read v J Lyons & Co Ltd [1947]",
      "Sedleigh-Denfield v O'Callaghan [1940]"
    ],
    "fun_fact": "This 1940 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-53",
    "subject": "Tort Law",
    "precedent": "An occupier aware of a natural hazard may owe a measured duty to take reasonable steps in light of both the risk and available resources.",
    "correct": "Leakey v National Trust [1980]",
    "options": [
      "Leakey v National Trust [1980]",
      "British Railways Board v Herrington [1972]",
      "White v Chief Constable of South Yorkshire Police [1999]",
      "Hunter v Canary Wharf Ltd [1997]"
    ],
    "fun_fact": "This 1980 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-54",
    "subject": "Tort Law",
    "precedent": "Deliberately using words or conduct calculated to cause severe distress can be actionable when recognised physical or psychiatric harm results.",
    "correct": "Wilkinson v Downton [1897]",
    "options": [
      "Jolley v Sutton LBC [2000]",
      "Wilkinson v Downton [1897]",
      "McFarlane v EE Caledonia Ltd [1994]",
      "Fearn v Board of Trustees of the Tate Gallery [2023]"
    ],
    "fun_fact": "This 1897 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-55",
    "subject": "Tort Law",
    "precedent": "False imprisonment requires total restraint; blocking only one direction while another route remains open is insufficient.",
    "correct": "Bird v Jones [1845]",
    "options": [
      "Lister v Hesley Hall Ltd [2001]",
      "Bolton v Stone [1951]",
      "Bird v Jones [1845]",
      "Sturges v Bridgman [1879]"
    ],
    "fun_fact": "This 1845 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-56",
    "subject": "Tort Law",
    "precedent": "Physical contact beyond the ordinary incidents of daily life is a battery unless justified or consented to.",
    "correct": "Collins v Wilcock [1984]",
    "options": [
      "Mohamud v WM Morrison Supermarkets plc [2016]",
      "Paris v Stepney Borough Council [1951]",
      "Coventry v Lawrence [2014]",
      "Collins v Wilcock [1984]"
    ],
    "fun_fact": "This 1984 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-57",
    "subject": "Tort Law",
    "precedent": "An unintended injury caused by careless driving must be pursued in negligence rather than recast as the intentional tort of trespass.",
    "correct": "Letang v Cooper [1965]",
    "options": [
      "Letang v Cooper [1965]",
      "Cox v Ministry of Justice [2016]",
      "Watt v Hertfordshire County Council [1954]",
      "Sedleigh-Denfield v O'Callaghan [1940]"
    ],
    "fun_fact": "This 1965 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-58",
    "subject": "Tort Law",
    "precedent": "An occupier was not required to prevent an adult from choosing an obvious risk where the premises were not themselves unusually dangerous.",
    "correct": "Tomlinson v Congleton Borough Council [2003]",
    "options": [
      "Armes v Nottinghamshire County Council [2017]",
      "Tomlinson v Congleton Borough Council [2003]",
      "Latimer v AEC Ltd [1953]",
      "Leakey v National Trust [1980]"
    ],
    "fun_fact": "This 2003 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-59",
    "subject": "Tort Law",
    "precedent": "More than one person may be an occupier if each has sufficient control, and contractual arrangements do not conclusively decide that question.",
    "correct": "Wheat v E Lacon & Co Ltd [1966]",
    "options": [
      "Various Claimants v Catholic Child Welfare Society [2012]",
      "Nettleship v Weston [1971]",
      "Wheat v E Lacon & Co Ltd [1966]",
      "Wilkinson v Downton [1897]"
    ],
    "fun_fact": "This 1966 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-60",
    "subject": "Tort Law",
    "precedent": "An occupier owed trespassing children a duty of common humanity, paving the way for the statutory duty to non-visitors.",
    "correct": "British Railways Board v Herrington [1972]",
    "options": [
      "Barclays Bank plc v Various Claimants [2020]",
      "Mullin v Richards [1998]",
      "Bird v Jones [1845]",
      "British Railways Board v Herrington [1972]"
    ],
    "fun_fact": "This 1972 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-61",
    "subject": "Tort Law",
    "precedent": "An abandoned boat posed a foreseeable danger to children, and the precise way in which serious injury occurred did not make it too remote.",
    "correct": "Jolley v Sutton LBC [2000]",
    "options": [
      "Jolley v Sutton LBC [2000]",
      "Reynolds v Times Newspapers Ltd [2001]",
      "Bolam v Friern Hospital Management Committee [1957]",
      "Collins v Wilcock [1984]"
    ],
    "fun_fact": "This 2000 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-62",
    "subject": "Tort Law",
    "precedent": "An employer may be vicariously liable where an employee's abuse is closely connected with the duties entrusted to him.",
    "correct": "Lister v Hesley Hall Ltd [2001]",
    "options": [
      "Lachaux v Independent Print Ltd [2019]",
      "Lister v Hesley Hall Ltd [2001]",
      "Bolitho v City and Hackney Health Authority [1998]",
      "Letang v Cooper [1965]"
    ],
    "fun_fact": "This 2001 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-63",
    "subject": "Tort Law",
    "precedent": "A supermarket was liable where an employee's assault was an unbroken misuse of the position assigned to deal with customers.",
    "correct": "Mohamud v WM Morrison Supermarkets plc [2016]",
    "options": [
      "Derbyshire County Council v Times Newspapers Ltd [1993]",
      "Montgomery v Lanarkshire Health Board [2015]",
      "Mohamud v WM Morrison Supermarkets plc [2016]",
      "Tomlinson v Congleton Borough Council [2003]"
    ],
    "fun_fact": "This 2016 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-64",
    "subject": "Tort Law",
    "precedent": "Vicarious liability may extend beyond contracts of employment where work is integrated into, and creates risk for, the defendant's enterprise.",
    "correct": "Cox v Ministry of Justice [2016]",
    "options": [
      "Donoghue v Stevenson [1932]",
      "Chester v Afshar [2004]",
      "Wheat v E Lacon & Co Ltd [1966]",
      "Cox v Ministry of Justice [2016]"
    ],
    "fun_fact": "This 2016 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-65",
    "subject": "Tort Law",
    "precedent": "A local authority was vicariously liable for abuse by foster carers where the relationship and enterprise risk justified treating it as employment-like.",
    "correct": "Armes v Nottinghamshire County Council [2017]",
    "options": [
      "Armes v Nottinghamshire County Council [2017]",
      "Caparo Industries plc v Dickman [1990]",
      "Barnett v Chelsea and Kensington Hospital Management Committee [1969]",
      "British Railways Board v Herrington [1972]"
    ],
    "fun_fact": "This 2017 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-66",
    "subject": "Tort Law",
    "precedent": "A relationship akin to employment can support vicarious liability when the defendant's organisation placed the tortfeasor in a position that created the risk.",
    "correct": "Various Claimants v Catholic Child Welfare Society [2012]",
    "options": [
      "Robinson v Chief Constable of West Yorkshire Police [2018]",
      "Various Claimants v Catholic Child Welfare Society [2012]",
      "Bonnington Castings Ltd v Wardlaw [1956]",
      "Jolley v Sutton LBC [2000]"
    ],
    "fun_fact": "This 2012 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-67",
    "subject": "Tort Law",
    "precedent": "An organisation was not vicariously liable for a genuinely independent contractor carrying on business on his own account.",
    "correct": "Barclays Bank plc v Various Claimants [2020]",
    "options": [
      "Murphy v Brentwood District Council [1991]",
      "McGhee v National Coal Board [1973]",
      "Barclays Bank plc v Various Claimants [2020]",
      "Lister v Hesley Hall Ltd [2001]"
    ],
    "fun_fact": "This 2020 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-68",
    "subject": "Tort Law",
    "precedent": "Responsible journalism on a matter of public interest could receive qualified protection, a common-law approach later replaced by statute.",
    "correct": "Reynolds v Times Newspapers Ltd [2001]",
    "options": [
      "Hedley Byrne & Co Ltd v Heller & Partners Ltd [1964]",
      "Fairchild v Glenhaven Funeral Services Ltd [2002]",
      "Mohamud v WM Morrison Supermarkets plc [2016]",
      "Reynolds v Times Newspapers Ltd [2001]"
    ],
    "fun_fact": "This 2001 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-69",
    "subject": "Tort Law",
    "precedent": "A defamation claimant must prove that publication caused or was likely to cause serious harm rather than relying only on the tendency of the words.",
    "correct": "Lachaux v Independent Print Ltd [2019]",
    "options": [
      "Lachaux v Independent Print Ltd [2019]",
      "Spring v Guardian Assurance plc [1994]",
      "Barker v Corus UK Ltd [2006]",
      "Cox v Ministry of Justice [2016]"
    ],
    "fun_fact": "This 2019 decision remains a familiar tort teaching authority."
  },
  {
    "id": "tort-70",
    "subject": "Tort Law",
    "precedent": "A governmental body cannot sue in defamation because open criticism of public administration must not be inhibited by such actions.",
    "correct": "Derbyshire County Council v Times Newspapers Ltd [1993]",
    "options": [
      "White v Jones [1995]",
      "Derbyshire County Council v Times Newspapers Ltd [1993]",
      "Sienkiewicz v Greif (UK) Ltd [2011]",
      "Armes v Nottinghamshire County Council [2017]"
    ],
    "fun_fact": "This 1993 decision remains a familiar tort teaching authority."
  },
  {
    "id": "contract-01",
    "subject": "Contract Law",
    "precedent": "A clear advertisement promising payment on performance can be a unilateral offer, accepted by carrying out its conditions without separate notice.",
    "correct": "Carlill v Carbolic Smoke Ball Co [1893]",
    "options": [
      "Carlill v Carbolic Smoke Ball Co [1893]",
      "Blackpool and Fylde Aero Club Ltd v Blackpool BC [1990]",
      "Jones v Padavatton [1969]",
      "Krell v Henry [1903]"
    ],
    "fun_fact": "This 1893 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-02",
    "subject": "Contract Law",
    "precedent": "Goods displayed on self-service shelves are invitations to treat; the customer's offer is made at the checkout.",
    "correct": "Pharmaceutical Society of Great Britain v Boots Cash Chemists [1953]",
    "options": [
      "Hyde v Wrench [1840]",
      "Pharmaceutical Society of Great Britain v Boots Cash Chemists [1953]",
      "Edwards v Skyways Ltd [1964]",
      "Tsakiroglou & Co Ltd v Noblee Thorl GmbH [1962]"
    ],
    "fun_fact": "This 1953 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-03",
    "subject": "Contract Law",
    "precedent": "Displaying goods in a shop window is ordinarily an invitation to treat rather than a contractual offer.",
    "correct": "Fisher v Bell [1961]",
    "options": [
      "Stevenson, Jacques & Co v McLean [1880]",
      "Rose & Frank Co v JR Crompton & Bros Ltd [1925]",
      "Fisher v Bell [1961]",
      "Tweddle v Atkinson [1861]"
    ],
    "fun_fact": "This 1961 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-04",
    "subject": "Contract Law",
    "precedent": "A general advertisement for goods is normally an invitation to treat unless its wording shows a commitment to be bound.",
    "correct": "Partridge v Crittenden [1968]",
    "options": [
      "Butler Machine Tool Co Ltd v Ex-Cell-O Corp [1979]",
      "L'Estrange v F Graucob Ltd [1934]",
      "Beswick v Beswick [1968]",
      "Partridge v Crittenden [1968]"
    ],
    "fun_fact": "This 1968 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-05",
    "subject": "Contract Law",
    "precedent": "Supplying a lowest price in response to an inquiry does not by itself amount to an offer to sell.",
    "correct": "Harvey v Facey [1893]",
    "options": [
      "Harvey v Facey [1893]",
      "Felthouse v Bindley [1862]",
      "Curtis v Chemical Cleaning & Dyeing Co [1951]",
      "Nisshin Shipping Co Ltd v Cleaves & Co Ltd [2003]"
    ],
    "fun_fact": "This 1893 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-06",
    "subject": "Contract Law",
    "precedent": "Language stating that a council may be prepared to sell lacked the commitment required for an offer.",
    "correct": "Gibson v Manchester City Council [1979]",
    "options": [
      "Brogden v Metropolitan Railway Co [1877]",
      "Gibson v Manchester City Council [1979]",
      "Olley v Marlborough Court Ltd [1949]",
      "Carlill v Carbolic Smoke Ball Co [1893]"
    ],
    "fun_fact": "This 1979 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-07",
    "subject": "Contract Law",
    "precedent": "An agreement was formed where the council's language and signed document objectively showed a present commitment despite remaining administration.",
    "correct": "Storer v Manchester City Council [1974]",
    "options": [
      "Entores Ltd v Miles Far East Corp [1955]",
      "Thornton v Shoe Lane Parking Ltd [1971]",
      "Storer v Manchester City Council [1974]",
      "Pharmaceutical Society of Great Britain v Boots Cash Chemists [1953]"
    ],
    "fun_fact": "This 1974 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-08",
    "subject": "Contract Law",
    "precedent": "A tendering process may contain a collateral promise to consider a conforming bid submitted on time.",
    "correct": "Blackpool and Fylde Aero Club Ltd v Blackpool BC [1990]",
    "options": [
      "Brinkibon Ltd v Stahag Stahl [1983]",
      "Parker v South Eastern Railway Co [1877]",
      "Fisher v Bell [1961]",
      "Blackpool and Fylde Aero Club Ltd v Blackpool BC [1990]"
    ],
    "fun_fact": "This 1990 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-09",
    "subject": "Contract Law",
    "precedent": "A counter-offer rejects the original offer, which cannot later be accepted unless renewed.",
    "correct": "Hyde v Wrench [1840]",
    "options": [
      "Hyde v Wrench [1840]",
      "Adams v Lindsell [1818]",
      "Interfoto Picture Library Ltd v Stiletto Visual Programmes Ltd [1989]",
      "Partridge v Crittenden [1968]"
    ],
    "fun_fact": "This 1840 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-10",
    "subject": "Contract Law",
    "precedent": "A request for information does not reject an offer when it does not propose different terms.",
    "correct": "Stevenson, Jacques & Co v McLean [1880]",
    "options": [
      "Household Fire Insurance Co v Grant [1879]",
      "Stevenson, Jacques & Co v McLean [1880]",
      "Chapelton v Barry UDC [1940]",
      "Harvey v Facey [1893]"
    ],
    "fun_fact": "This 1880 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-11",
    "subject": "Contract Law",
    "precedent": "In a battle of forms, agreement is found objectively from offer, counter-offer and acceptance, often on the terms of the last form accepted by conduct.",
    "correct": "Butler Machine Tool Co Ltd v Ex-Cell-O Corp [1979]",
    "options": [
      "Holwell Securities Ltd v Hughes [1974]",
      "McCutcheon v David MacBrayne Ltd [1964]",
      "Butler Machine Tool Co Ltd v Ex-Cell-O Corp [1979]",
      "Gibson v Manchester City Council [1979]"
    ],
    "fun_fact": "This 1979 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-12",
    "subject": "Contract Law",
    "precedent": "An offeror cannot impose acceptance through the offeree's silence, even when the offeree privately intends to accept.",
    "correct": "Felthouse v Bindley [1862]",
    "options": [
      "Byrne v Van Tienhoven [1880]",
      "Photo Production Ltd v Securicor Transport Ltd [1980]",
      "Storer v Manchester City Council [1974]",
      "Felthouse v Bindley [1862]"
    ],
    "fun_fact": "This 1862 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-13",
    "subject": "Contract Law",
    "precedent": "A contract can arise by conduct where parties perform on the basis of a draft agreement despite no formal communication of acceptance.",
    "correct": "Brogden v Metropolitan Railway Co [1877]",
    "options": [
      "Brogden v Metropolitan Railway Co [1877]",
      "Dickinson v Dodds [1876]",
      "George Mitchell (Chesterhall) Ltd v Finney Lock Seeds Ltd [1983]",
      "Blackpool and Fylde Aero Club Ltd v Blackpool BC [1990]"
    ],
    "fun_fact": "This 1877 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-14",
    "subject": "Contract Law",
    "precedent": "Acceptance by an instantaneous communication normally takes effect when received, not when sent.",
    "correct": "Entores Ltd v Miles Far East Corp [1955]",
    "options": [
      "Errington v Errington and Woods [1952]",
      "Entores Ltd v Miles Far East Corp [1955]",
      "Hong Kong Fir Shipping Co Ltd v Kawasaki Kisen Kaisha Ltd [1962]",
      "Hyde v Wrench [1840]"
    ],
    "fun_fact": "This 1955 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-15",
    "subject": "Contract Law",
    "precedent": "The time and place of an instantaneous acceptance depend on the parties' intentions, business practice and allocation of communication risk.",
    "correct": "Brinkibon Ltd v Stahag Stahl [1983]",
    "options": [
      "Daulia Ltd v Four Millbank Nominees Ltd [1978]",
      "Poussard v Spiers and Pond [1876]",
      "Brinkibon Ltd v Stahag Stahl [1983]",
      "Stevenson, Jacques & Co v McLean [1880]"
    ],
    "fun_fact": "This 1983 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-16",
    "subject": "Contract Law",
    "precedent": "Where post is an authorised means, acceptance generally takes effect when the letter is properly posted.",
    "correct": "Adams v Lindsell [1818]",
    "options": [
      "Currie v Misa [1875]",
      "Bettini v Gye [1876]",
      "Butler Machine Tool Co Ltd v Ex-Cell-O Corp [1979]",
      "Adams v Lindsell [1818]"
    ],
    "fun_fact": "This 1818 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-17",
    "subject": "Contract Law",
    "precedent": "The postal rule can bind an offeror even when the acceptance letter is lost and never arrives.",
    "correct": "Household Fire Insurance Co v Grant [1879]",
    "options": [
      "Household Fire Insurance Co v Grant [1879]",
      "Thomas v Thomas [1842]",
      "Schuler AG v Wickman Machine Tool Sales Ltd [1974]",
      "Felthouse v Bindley [1862]"
    ],
    "fun_fact": "This 1879 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-18",
    "subject": "Contract Law",
    "precedent": "Wording requiring notice to the offeror displaced the postal rule, so actual communication was necessary.",
    "correct": "Holwell Securities Ltd v Hughes [1974]",
    "options": [
      "Chappell & Co Ltd v Nestlé Co Ltd [1960]",
      "Holwell Securities Ltd v Hughes [1974]",
      "Hadley v Baxendale [1854]",
      "Brogden v Metropolitan Railway Co [1877]"
    ],
    "fun_fact": "This 1974 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-19",
    "subject": "Contract Law",
    "precedent": "Revocation has no effect until communicated to the offeree, even if the withdrawal was posted earlier.",
    "correct": "Byrne v Van Tienhoven [1880]",
    "options": [
      "Stilk v Myrick [1809]",
      "Victoria Laundry (Windsor) Ltd v Newman Industries Ltd [1949]",
      "Byrne v Van Tienhoven [1880]",
      "Entores Ltd v Miles Far East Corp [1955]"
    ],
    "fun_fact": "This 1880 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-20",
    "subject": "Contract Law",
    "precedent": "Reliable information that the offeror has sold to another can indirectly communicate revocation before acceptance.",
    "correct": "Dickinson v Dodds [1876]",
    "options": [
      "Hartley v Ponsonby [1857]",
      "Koufos v C Czarnikow Ltd (The Heron II) [1969]",
      "Brinkibon Ltd v Stahag Stahl [1983]",
      "Dickinson v Dodds [1876]"
    ],
    "fun_fact": "This 1876 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-21",
    "subject": "Contract Law",
    "precedent": "Once an offeree begins the requested performance of a unilateral offer, the offeror cannot ordinarily revoke while performance continues.",
    "correct": "Errington v Errington and Woods [1952]",
    "options": [
      "Errington v Errington and Woods [1952]",
      "Williams v Roffey Bros & Nicholls (Contractors) Ltd [1991]",
      "Transfield Shipping Inc v Mercator Shipping Inc (The Achilleas) [2008]",
      "Adams v Lindsell [1818]"
    ],
    "fun_fact": "This 1952 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-22",
    "subject": "Contract Law",
    "precedent": "A unilateral offer carries an implied obligation not to prevent completion once the offeree has embarked on performance.",
    "correct": "Daulia Ltd v Four Millbank Nominees Ltd [1978]",
    "options": [
      "Glasbrook Bros Ltd v Glamorgan CC [1925]",
      "Daulia Ltd v Four Millbank Nominees Ltd [1978]",
      "Ruxley Electronics and Construction Ltd v Forsyth [1996]",
      "Household Fire Insurance Co v Grant [1879]"
    ],
    "fun_fact": "This 1978 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-23",
    "subject": "Contract Law",
    "precedent": "Consideration consists of a legally recognised benefit to one party or detriment undertaken by the other.",
    "correct": "Currie v Misa [1875]",
    "options": [
      "Pao On v Lau Yiu Long [1980]",
      "Robinson v Harman [1848]",
      "Currie v Misa [1875]",
      "Holwell Securities Ltd v Hughes [1974]"
    ],
    "fun_fact": "This 1875 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-24",
    "subject": "Contract Law",
    "precedent": "Consideration must have legal sufficiency but need not be economically adequate.",
    "correct": "Thomas v Thomas [1842]",
    "options": [
      "Re McArdle [1951]",
      "Anglia Television Ltd v Reed [1972]",
      "Byrne v Van Tienhoven [1880]",
      "Thomas v Thomas [1842]"
    ],
    "fun_fact": "This 1842 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-25",
    "subject": "Contract Law",
    "precedent": "Items of trivial value can form part of consideration when the promisor requests them as the price of the promise.",
    "correct": "Chappell & Co Ltd v Nestlé Co Ltd [1960]",
    "options": [
      "Chappell & Co Ltd v Nestlé Co Ltd [1960]",
      "Lampleigh v Brathwait [1615]",
      "Smith v Hughes [1871]",
      "Dickinson v Dodds [1876]"
    ],
    "fun_fact": "This 1960 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-26",
    "subject": "Contract Law",
    "precedent": "Performing an existing contractual duty normally supplies no fresh consideration for an additional promise.",
    "correct": "Stilk v Myrick [1809]",
    "options": [
      "Pinnel's Case [1602]",
      "Stilk v Myrick [1809]",
      "Bell v Lever Bros Ltd [1932]",
      "Errington v Errington and Woods [1952]"
    ],
    "fun_fact": "This 1809 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-27",
    "subject": "Contract Law",
    "precedent": "Performance that becomes substantially more onerous than the original contractual duty can constitute fresh consideration.",
    "correct": "Hartley v Ponsonby [1857]",
    "options": [
      "Foakes v Beer [1884]",
      "Great Peace Shipping Ltd v Tsavliris Salvage (International) Ltd [2002]",
      "Hartley v Ponsonby [1857]",
      "Daulia Ltd v Four Millbank Nominees Ltd [1978]"
    ],
    "fun_fact": "This 1857 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-28",
    "subject": "Contract Law",
    "precedent": "A promised practical benefit from timely performance may support an agreement to pay more, provided there is no economic duress or fraud.",
    "correct": "Williams v Roffey Bros & Nicholls (Contractors) Ltd [1991]",
    "options": [
      "Re Selectmove Ltd [1995]",
      "Shogun Finance Ltd v Hudson [2003]",
      "Currie v Misa [1875]",
      "Williams v Roffey Bros & Nicholls (Contractors) Ltd [1991]"
    ],
    "fun_fact": "This 1991 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-29",
    "subject": "Contract Law",
    "precedent": "Police provided consideration where requested protection went beyond what their public duty required.",
    "correct": "Glasbrook Bros Ltd v Glamorgan CC [1925]",
    "options": [
      "Glasbrook Bros Ltd v Glamorgan CC [1925]",
      "D & C Builders Ltd v Rees [1966]",
      "Redgrave v Hurd [1881]",
      "Thomas v Thomas [1842]"
    ],
    "fun_fact": "This 1925 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-30",
    "subject": "Contract Law",
    "precedent": "An earlier act may support a later promise where it was requested, payment was understood, and the promise would have been enforceable if made in advance.",
    "correct": "Pao On v Lau Yiu Long [1980]",
    "options": [
      "Central London Property Trust Ltd v High Trees House Ltd [1947]",
      "Pao On v Lau Yiu Long [1980]",
      "Derry v Peek [1889]",
      "Chappell & Co Ltd v Nestlé Co Ltd [1960]"
    ],
    "fun_fact": "This 1980 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-31",
    "subject": "Contract Law",
    "precedent": "Work completed voluntarily before a promise of payment is past consideration and cannot support that promise.",
    "correct": "Re McArdle [1951]",
    "options": [
      "Combe v Combe [1951]",
      "Esso Petroleum Co Ltd v Mardon [1976]",
      "Re McArdle [1951]",
      "Stilk v Myrick [1809]"
    ],
    "fun_fact": "This 1951 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-32",
    "subject": "Contract Law",
    "precedent": "A requested service followed by a promise of payment can be treated as one transaction where remuneration was understood.",
    "correct": "Lampleigh v Brathwait [1615]",
    "options": [
      "Balfour v Balfour [1919]",
      "Universe Tankships Inc of Monrovia v ITWF [1983]",
      "Hartley v Ponsonby [1857]",
      "Lampleigh v Brathwait [1615]"
    ],
    "fun_fact": "This 1615 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-33",
    "subject": "Contract Law",
    "precedent": "Part-payment of a debt on the due date is not ordinarily satisfaction of the whole without some fresh element.",
    "correct": "Pinnel's Case [1602]",
    "options": [
      "Pinnel's Case [1602]",
      "Merritt v Merritt [1970]",
      "National Carriers Ltd v Panalpina (Northern) Ltd [1981]",
      "Williams v Roffey Bros & Nicholls (Contractors) Ltd [1991]"
    ],
    "fun_fact": "This 1602 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-34",
    "subject": "Contract Law",
    "precedent": "A creditor's unsupported promise to accept instalments in full settlement did not prevent recovery of the remaining interest.",
    "correct": "Foakes v Beer [1884]",
    "options": [
      "Jones v Padavatton [1969]",
      "Foakes v Beer [1884]",
      "Taylor v Caldwell [1863]",
      "Glasbrook Bros Ltd v Glamorgan CC [1925]"
    ],
    "fun_fact": "This 1884 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-35",
    "subject": "Contract Law",
    "precedent": "The practical-benefit approach to promises to pay more does not displace the rule governing part-payment of debt.",
    "correct": "Re Selectmove Ltd [1995]",
    "options": [
      "Edwards v Skyways Ltd [1964]",
      "Davis Contractors Ltd v Fareham UDC [1956]",
      "Re Selectmove Ltd [1995]",
      "Pao On v Lau Yiu Long [1980]"
    ],
    "fun_fact": "This 1995 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-36",
    "subject": "Contract Law",
    "precedent": "Promissory estoppel is unavailable where a debtor pressured a vulnerable creditor into accepting less.",
    "correct": "D & C Builders Ltd v Rees [1966]",
    "options": [
      "Rose & Frank Co v JR Crompton & Bros Ltd [1925]",
      "Krell v Henry [1903]",
      "Re McArdle [1951]",
      "D & C Builders Ltd v Rees [1966]"
    ],
    "fun_fact": "This 1966 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-37",
    "subject": "Contract Law",
    "precedent": "A clear promise intended to affect legal relations may suspend strict rights when relied upon, though estoppel generally operates as a shield.",
    "correct": "Central London Property Trust Ltd v High Trees House Ltd [1947]",
    "options": [
      "Central London Property Trust Ltd v High Trees House Ltd [1947]",
      "L'Estrange v F Graucob Ltd [1934]",
      "Tsakiroglou & Co Ltd v Noblee Thorl GmbH [1962]",
      "Lampleigh v Brathwait [1615]"
    ],
    "fun_fact": "This 1947 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-38",
    "subject": "Contract Law",
    "precedent": "Promissory estoppel does not create a new cause of action where no enforceable right otherwise exists.",
    "correct": "Combe v Combe [1951]",
    "options": [
      "Curtis v Chemical Cleaning & Dyeing Co [1951]",
      "Combe v Combe [1951]",
      "Tweddle v Atkinson [1861]",
      "Pinnel's Case [1602]"
    ],
    "fun_fact": "This 1951 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-39",
    "subject": "Contract Law",
    "precedent": "Ordinary domestic arrangements between spouses living amicably are presumed not to be intended as legally binding.",
    "correct": "Balfour v Balfour [1919]",
    "options": [
      "Olley v Marlborough Court Ltd [1949]",
      "Beswick v Beswick [1968]",
      "Balfour v Balfour [1919]",
      "Foakes v Beer [1884]"
    ],
    "fun_fact": "This 1919 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-40",
    "subject": "Contract Law",
    "precedent": "An agreement between separated spouses, recorded in writing, was intended to have legal effect.",
    "correct": "Merritt v Merritt [1970]",
    "options": [
      "Thornton v Shoe Lane Parking Ltd [1971]",
      "Nisshin Shipping Co Ltd v Cleaves & Co Ltd [2003]",
      "Re Selectmove Ltd [1995]",
      "Merritt v Merritt [1970]"
    ],
    "fun_fact": "This 1970 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-41",
    "subject": "Contract Law",
    "precedent": "A family arrangement concerning study and maintenance lacked contractual intention in its circumstances.",
    "correct": "Jones v Padavatton [1969]",
    "options": [
      "Jones v Padavatton [1969]",
      "Parker v South Eastern Railway Co [1877]",
      "Carlill v Carbolic Smoke Ball Co [1893]",
      "D & C Builders Ltd v Rees [1966]"
    ],
    "fun_fact": "This 1969 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-42",
    "subject": "Contract Law",
    "precedent": "Commercial promises are presumed legally intended, and clear evidence is required to rebut that presumption.",
    "correct": "Edwards v Skyways Ltd [1964]",
    "options": [
      "Interfoto Picture Library Ltd v Stiletto Visual Programmes Ltd [1989]",
      "Edwards v Skyways Ltd [1964]",
      "Pharmaceutical Society of Great Britain v Boots Cash Chemists [1953]",
      "Central London Property Trust Ltd v High Trees House Ltd [1947]"
    ],
    "fun_fact": "This 1964 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-43",
    "subject": "Contract Law",
    "precedent": "An express honour clause can rebut contractual intention even within a commercial arrangement.",
    "correct": "Rose & Frank Co v JR Crompton & Bros Ltd [1925]",
    "options": [
      "Chapelton v Barry UDC [1940]",
      "Fisher v Bell [1961]",
      "Rose & Frank Co v JR Crompton & Bros Ltd [1925]",
      "Combe v Combe [1951]"
    ],
    "fun_fact": "This 1925 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-44",
    "subject": "Contract Law",
    "precedent": "A person signing a contractual document is generally bound by its terms in the absence of fraud, misrepresentation or another recognised vitiating factor.",
    "correct": "L'Estrange v F Graucob Ltd [1934]",
    "options": [
      "McCutcheon v David MacBrayne Ltd [1964]",
      "Partridge v Crittenden [1968]",
      "Balfour v Balfour [1919]",
      "L'Estrange v F Graucob Ltd [1934]"
    ],
    "fun_fact": "This 1934 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-45",
    "subject": "Contract Law",
    "precedent": "A party cannot rely on an exclusion clause whose effect was misrepresented when the contract was made.",
    "correct": "Curtis v Chemical Cleaning & Dyeing Co [1951]",
    "options": [
      "Curtis v Chemical Cleaning & Dyeing Co [1951]",
      "Photo Production Ltd v Securicor Transport Ltd [1980]",
      "Harvey v Facey [1893]",
      "Merritt v Merritt [1970]"
    ],
    "fun_fact": "This 1951 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-46",
    "subject": "Contract Law",
    "precedent": "A term displayed only after the contract was concluded was incorporated too late.",
    "correct": "Olley v Marlborough Court Ltd [1949]",
    "options": [
      "George Mitchell (Chesterhall) Ltd v Finney Lock Seeds Ltd [1983]",
      "Olley v Marlborough Court Ltd [1949]",
      "Gibson v Manchester City Council [1979]",
      "Jones v Padavatton [1969]"
    ],
    "fun_fact": "This 1949 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-47",
    "subject": "Contract Law",
    "precedent": "Onerous terms require especially clear notice before or at contracting, and an automated contract is formed when the machine accepts the customer's act.",
    "correct": "Thornton v Shoe Lane Parking Ltd [1971]",
    "options": [
      "Hong Kong Fir Shipping Co Ltd v Kawasaki Kisen Kaisha Ltd [1962]",
      "Storer v Manchester City Council [1974]",
      "Thornton v Shoe Lane Parking Ltd [1971]",
      "Edwards v Skyways Ltd [1964]"
    ],
    "fun_fact": "This 1971 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-48",
    "subject": "Contract Law",
    "precedent": "A term may be incorporated where reasonable notice is given, whether or not the recipient actually reads it.",
    "correct": "Parker v South Eastern Railway Co [1877]",
    "options": [
      "Poussard v Spiers and Pond [1876]",
      "Blackpool and Fylde Aero Club Ltd v Blackpool BC [1990]",
      "Rose & Frank Co v JR Crompton & Bros Ltd [1925]",
      "Parker v South Eastern Railway Co [1877]"
    ],
    "fun_fact": "This 1877 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-49",
    "subject": "Contract Law",
    "precedent": "A particularly burdensome term was not incorporated because it had not been brought fairly and prominently to the other party's attention.",
    "correct": "Interfoto Picture Library Ltd v Stiletto Visual Programmes Ltd [1989]",
    "options": [
      "Interfoto Picture Library Ltd v Stiletto Visual Programmes Ltd [1989]",
      "Bettini v Gye [1876]",
      "Hyde v Wrench [1840]",
      "L'Estrange v F Graucob Ltd [1934]"
    ],
    "fun_fact": "This 1989 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-50",
    "subject": "Contract Law",
    "precedent": "A ticket that reasonably appears to be only a receipt is not necessarily a contractual document carrying exclusion terms.",
    "correct": "Chapelton v Barry UDC [1940]",
    "options": [
      "Schuler AG v Wickman Machine Tool Sales Ltd [1974]",
      "Chapelton v Barry UDC [1940]",
      "Stevenson, Jacques & Co v McLean [1880]",
      "Curtis v Chemical Cleaning & Dyeing Co [1951]"
    ],
    "fun_fact": "This 1940 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-51",
    "subject": "Contract Law",
    "precedent": "Previous dealings incorporate a term only when they are sufficiently regular and consistent to justify that inference.",
    "correct": "McCutcheon v David MacBrayne Ltd [1964]",
    "options": [
      "Hadley v Baxendale [1854]",
      "Butler Machine Tool Co Ltd v Ex-Cell-O Corp [1979]",
      "McCutcheon v David MacBrayne Ltd [1964]",
      "Olley v Marlborough Court Ltd [1949]"
    ],
    "fun_fact": "This 1964 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-52",
    "subject": "Contract Law",
    "precedent": "Exclusion clauses are interpreted by ordinary construction and statutory controls; there is no automatic rule invalidating them for a fundamental breach.",
    "correct": "Photo Production Ltd v Securicor Transport Ltd [1980]",
    "options": [
      "Victoria Laundry (Windsor) Ltd v Newman Industries Ltd [1949]",
      "Felthouse v Bindley [1862]",
      "Thornton v Shoe Lane Parking Ltd [1971]",
      "Photo Production Ltd v Securicor Transport Ltd [1980]"
    ],
    "fun_fact": "This 1980 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-53",
    "subject": "Contract Law",
    "precedent": "Reasonableness of a limitation clause depends on commercial realities including bargaining position, insurance and the parties' conduct.",
    "correct": "George Mitchell (Chesterhall) Ltd v Finney Lock Seeds Ltd [1983]",
    "options": [
      "George Mitchell (Chesterhall) Ltd v Finney Lock Seeds Ltd [1983]",
      "Koufos v C Czarnikow Ltd (The Heron II) [1969]",
      "Brogden v Metropolitan Railway Co [1877]",
      "Parker v South Eastern Railway Co [1877]"
    ],
    "fun_fact": "This 1983 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-54",
    "subject": "Contract Law",
    "precedent": "For an innominate term, termination depends on whether the breach substantially deprives the innocent party of the contract's expected benefit.",
    "correct": "Hong Kong Fir Shipping Co Ltd v Kawasaki Kisen Kaisha Ltd [1962]",
    "options": [
      "Transfield Shipping Inc v Mercator Shipping Inc (The Achilleas) [2008]",
      "Hong Kong Fir Shipping Co Ltd v Kawasaki Kisen Kaisha Ltd [1962]",
      "Entores Ltd v Miles Far East Corp [1955]",
      "Interfoto Picture Library Ltd v Stiletto Visual Programmes Ltd [1989]"
    ],
    "fun_fact": "This 1962 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-55",
    "subject": "Contract Law",
    "precedent": "Failure to perform an obligation central to an engagement amounted to breach of condition and justified termination.",
    "correct": "Poussard v Spiers and Pond [1876]",
    "options": [
      "Ruxley Electronics and Construction Ltd v Forsyth [1996]",
      "Brinkibon Ltd v Stahag Stahl [1983]",
      "Poussard v Spiers and Pond [1876]",
      "Chapelton v Barry UDC [1940]"
    ],
    "fun_fact": "This 1876 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-56",
    "subject": "Contract Law",
    "precedent": "Breach of a preliminary rehearsal obligation was breach of warranty and supported damages but not termination.",
    "correct": "Bettini v Gye [1876]",
    "options": [
      "Robinson v Harman [1848]",
      "Adams v Lindsell [1818]",
      "McCutcheon v David MacBrayne Ltd [1964]",
      "Bettini v Gye [1876]"
    ],
    "fun_fact": "This 1876 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-57",
    "subject": "Contract Law",
    "precedent": "Calling a term a condition is relevant but not always conclusive where that reading would produce commercially unreasonable consequences.",
    "correct": "Schuler AG v Wickman Machine Tool Sales Ltd [1974]",
    "options": [
      "Schuler AG v Wickman Machine Tool Sales Ltd [1974]",
      "Anglia Television Ltd v Reed [1972]",
      "Household Fire Insurance Co v Grant [1879]",
      "Photo Production Ltd v Securicor Transport Ltd [1980]"
    ],
    "fun_fact": "This 1974 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-58",
    "subject": "Contract Law",
    "precedent": "Contract damages cover losses arising ordinarily from the breach or from special circumstances communicated when the agreement was made.",
    "correct": "Hadley v Baxendale [1854]",
    "options": [
      "Smith v Hughes [1871]",
      "Hadley v Baxendale [1854]",
      "Holwell Securities Ltd v Hughes [1974]",
      "George Mitchell (Chesterhall) Ltd v Finney Lock Seeds Ltd [1983]"
    ],
    "fun_fact": "This 1854 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-59",
    "subject": "Contract Law",
    "precedent": "Ordinary lost profits were recoverable from delayed machinery, but exceptional profits from unusual contracts were too remote without notice.",
    "correct": "Victoria Laundry (Windsor) Ltd v Newman Industries Ltd [1949]",
    "options": [
      "Bell v Lever Bros Ltd [1932]",
      "Byrne v Van Tienhoven [1880]",
      "Victoria Laundry (Windsor) Ltd v Newman Industries Ltd [1949]",
      "Hong Kong Fir Shipping Co Ltd v Kawasaki Kisen Kaisha Ltd [1962]"
    ],
    "fun_fact": "This 1949 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-60",
    "subject": "Contract Law",
    "precedent": "Contract loss is recoverable where, at formation, it was not unlikely to result from breach; the test is stricter than tort foreseeability.",
    "correct": "Koufos v C Czarnikow Ltd (The Heron II) [1969]",
    "options": [
      "Great Peace Shipping Ltd v Tsavliris Salvage (International) Ltd [2002]",
      "Dickinson v Dodds [1876]",
      "Poussard v Spiers and Pond [1876]",
      "Koufos v C Czarnikow Ltd (The Heron II) [1969]"
    ],
    "fun_fact": "This 1969 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-61",
    "subject": "Contract Law",
    "precedent": "Remoteness may turn on whether the party objectively assumed responsibility for the type of loss within the relevant commercial setting.",
    "correct": "Transfield Shipping Inc v Mercator Shipping Inc (The Achilleas) [2008]",
    "options": [
      "Transfield Shipping Inc v Mercator Shipping Inc (The Achilleas) [2008]",
      "Shogun Finance Ltd v Hudson [2003]",
      "Errington v Errington and Woods [1952]",
      "Bettini v Gye [1876]"
    ],
    "fun_fact": "This 2008 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-62",
    "subject": "Contract Law",
    "precedent": "The cost of cure may be refused when wholly disproportionate, while a modest award may reflect lost amenity.",
    "correct": "Ruxley Electronics and Construction Ltd v Forsyth [1996]",
    "options": [
      "Redgrave v Hurd [1881]",
      "Ruxley Electronics and Construction Ltd v Forsyth [1996]",
      "Daulia Ltd v Four Millbank Nominees Ltd [1978]",
      "Schuler AG v Wickman Machine Tool Sales Ltd [1974]"
    ],
    "fun_fact": "This 1996 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-63",
    "subject": "Contract Law",
    "precedent": "Damages aim, so far as money can, to put the claimant in the position performance would have produced.",
    "correct": "Robinson v Harman [1848]",
    "options": [
      "Derry v Peek [1889]",
      "Currie v Misa [1875]",
      "Robinson v Harman [1848]",
      "Hadley v Baxendale [1854]"
    ],
    "fun_fact": "This 1848 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-64",
    "subject": "Contract Law",
    "precedent": "A claimant may recover wasted expenditure reasonably incurred in reliance on the contract, including suitable pre-contract spending.",
    "correct": "Anglia Television Ltd v Reed [1972]",
    "options": [
      "Esso Petroleum Co Ltd v Mardon [1976]",
      "Thomas v Thomas [1842]",
      "Victoria Laundry (Windsor) Ltd v Newman Industries Ltd [1949]",
      "Anglia Television Ltd v Reed [1972]"
    ],
    "fun_fact": "This 1972 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-65",
    "subject": "Contract Law",
    "precedent": "Contractual agreement is judged objectively; an undisclosed mistaken assumption does not prevail over outward words and conduct.",
    "correct": "Smith v Hughes [1871]",
    "options": [
      "Smith v Hughes [1871]",
      "Universe Tankships Inc of Monrovia v ITWF [1983]",
      "Chappell & Co Ltd v Nestlé Co Ltd [1960]",
      "Koufos v C Czarnikow Ltd (The Heron II) [1969]"
    ],
    "fun_fact": "This 1871 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-66",
    "subject": "Contract Law",
    "precedent": "Common mistake makes a contract void only where the shared error is fundamental to the subject matter or identity of the bargain.",
    "correct": "Bell v Lever Bros Ltd [1932]",
    "options": [
      "National Carriers Ltd v Panalpina (Northern) Ltd [1981]",
      "Bell v Lever Bros Ltd [1932]",
      "Stilk v Myrick [1809]",
      "Transfield Shipping Inc v Mercator Shipping Inc (The Achilleas) [2008]"
    ],
    "fun_fact": "This 1932 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-67",
    "subject": "Contract Law",
    "precedent": "At common law, shared mistake voids a contract only when performance is impossible or the subject matter is essentially different; no separate equitable rescission doctrine survives.",
    "correct": "Great Peace Shipping Ltd v Tsavliris Salvage (International) Ltd [2002]",
    "options": [
      "Taylor v Caldwell [1863]",
      "Hartley v Ponsonby [1857]",
      "Great Peace Shipping Ltd v Tsavliris Salvage (International) Ltd [2002]",
      "Ruxley Electronics and Construction Ltd v Forsyth [1996]"
    ],
    "fun_fact": "This 2002 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-68",
    "subject": "Contract Law",
    "precedent": "For a written distance transaction, identity was fundamental and construed from the document, rendering the agreement void for mistake.",
    "correct": "Shogun Finance Ltd v Hudson [2003]",
    "options": [
      "Davis Contractors Ltd v Fareham UDC [1956]",
      "Williams v Roffey Bros & Nicholls (Contractors) Ltd [1991]",
      "Robinson v Harman [1848]",
      "Shogun Finance Ltd v Hudson [2003]"
    ],
    "fun_fact": "This 2003 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-69",
    "subject": "Contract Law",
    "precedent": "A representee may rescind after relying on a false statement even though checking the truth was possible.",
    "correct": "Redgrave v Hurd [1881]",
    "options": [
      "Redgrave v Hurd [1881]",
      "Krell v Henry [1903]",
      "Glasbrook Bros Ltd v Glamorgan CC [1925]",
      "Anglia Television Ltd v Reed [1972]"
    ],
    "fun_fact": "This 1881 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-70",
    "subject": "Contract Law",
    "precedent": "Fraudulent misrepresentation requires a knowingly false statement, lack of honest belief, or recklessness as to truth.",
    "correct": "Derry v Peek [1889]",
    "options": [
      "Tsakiroglou & Co Ltd v Noblee Thorl GmbH [1962]",
      "Derry v Peek [1889]",
      "Pao On v Lau Yiu Long [1980]",
      "Smith v Hughes [1871]"
    ],
    "fun_fact": "This 1889 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-71",
    "subject": "Contract Law",
    "precedent": "A forecast made by a party with special expertise may carry contractual or negligent responsibility when reasonable care is absent.",
    "correct": "Esso Petroleum Co Ltd v Mardon [1976]",
    "options": [
      "Tweddle v Atkinson [1861]",
      "Re McArdle [1951]",
      "Esso Petroleum Co Ltd v Mardon [1976]",
      "Bell v Lever Bros Ltd [1932]"
    ],
    "fun_fact": "This 1976 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-72",
    "subject": "Contract Law",
    "precedent": "Economic duress requires illegitimate pressure that causes the agreement and leaves no practical choice.",
    "correct": "Universe Tankships Inc of Monrovia v ITWF [1983]",
    "options": [
      "Beswick v Beswick [1968]",
      "Lampleigh v Brathwait [1615]",
      "Great Peace Shipping Ltd v Tsavliris Salvage (International) Ltd [2002]",
      "Universe Tankships Inc of Monrovia v ITWF [1983]"
    ],
    "fun_fact": "This 1983 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-73",
    "subject": "Contract Law",
    "precedent": "Frustration can in principle apply to a lease, but a temporary interruption that leaves most of the term usable is insufficient.",
    "correct": "National Carriers Ltd v Panalpina (Northern) Ltd [1981]",
    "options": [
      "National Carriers Ltd v Panalpina (Northern) Ltd [1981]",
      "Nisshin Shipping Co Ltd v Cleaves & Co Ltd [2003]",
      "Pinnel's Case [1602]",
      "Shogun Finance Ltd v Hudson [2003]"
    ],
    "fun_fact": "This 1981 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-74",
    "subject": "Contract Law",
    "precedent": "Destruction of an essential subject matter without fault discharged the contract because continued performance became impossible.",
    "correct": "Taylor v Caldwell [1863]",
    "options": [
      "Carlill v Carbolic Smoke Ball Co [1893]",
      "Taylor v Caldwell [1863]",
      "Foakes v Beer [1884]",
      "Redgrave v Hurd [1881]"
    ],
    "fun_fact": "This 1863 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-75",
    "subject": "Contract Law",
    "precedent": "Unexpected expense or delay does not frustrate a contract unless the obligation becomes radically different from what was agreed.",
    "correct": "Davis Contractors Ltd v Fareham UDC [1956]",
    "options": [
      "Pharmaceutical Society of Great Britain v Boots Cash Chemists [1953]",
      "Re Selectmove Ltd [1995]",
      "Davis Contractors Ltd v Fareham UDC [1956]",
      "Derry v Peek [1889]"
    ],
    "fun_fact": "This 1956 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-76",
    "subject": "Contract Law",
    "precedent": "A contract was frustrated when the shared foundation of hiring a room to view the coronation procession failed.",
    "correct": "Krell v Henry [1903]",
    "options": [
      "Fisher v Bell [1961]",
      "D & C Builders Ltd v Rees [1966]",
      "Esso Petroleum Co Ltd v Mardon [1976]",
      "Krell v Henry [1903]"
    ],
    "fun_fact": "This 1903 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-77",
    "subject": "Contract Law",
    "precedent": "Closure of the usual route did not frustrate a shipping contract where a longer but lawful route remained available.",
    "correct": "Tsakiroglou & Co Ltd v Noblee Thorl GmbH [1962]",
    "options": [
      "Tsakiroglou & Co Ltd v Noblee Thorl GmbH [1962]",
      "Partridge v Crittenden [1968]",
      "Central London Property Trust Ltd v High Trees House Ltd [1947]",
      "Universe Tankships Inc of Monrovia v ITWF [1983]"
    ],
    "fun_fact": "This 1962 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-78",
    "subject": "Contract Law",
    "precedent": "A third party who supplied no consideration could not enforce a promise made for his benefit under the traditional privity rule.",
    "correct": "Tweddle v Atkinson [1861]",
    "options": [
      "Harvey v Facey [1893]",
      "Tweddle v Atkinson [1861]",
      "Combe v Combe [1951]",
      "National Carriers Ltd v Panalpina (Northern) Ltd [1981]"
    ],
    "fun_fact": "This 1861 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-79",
    "subject": "Contract Law",
    "precedent": "A widow could not enforce a promise personally as a third party but, as administratrix, obtained specific performance for the estate.",
    "correct": "Beswick v Beswick [1968]",
    "options": [
      "Gibson v Manchester City Council [1979]",
      "Balfour v Balfour [1919]",
      "Beswick v Beswick [1968]",
      "Taylor v Caldwell [1863]"
    ],
    "fun_fact": "This 1968 decision remains a familiar contract teaching authority."
  },
  {
    "id": "contract-80",
    "subject": "Contract Law",
    "precedent": "The Contracts (Rights of Third Parties) Act can permit an identified third party to enforce a term that purports to confer a benefit.",
    "correct": "Nisshin Shipping Co Ltd v Cleaves & Co Ltd [2003]",
    "options": [
      "Storer v Manchester City Council [1974]",
      "Merritt v Merritt [1970]",
      "Davis Contractors Ltd v Fareham UDC [1956]",
      "Nisshin Shipping Co Ltd v Cleaves & Co Ltd [2003]"
    ],
    "fun_fact": "This 2003 decision remains a familiar contract teaching authority."
  },
  {
    "id": "criminal-01",
    "subject": "Criminal Law",
    "precedent": "A jury may find intention where death or serious injury was a virtual certainty from the defendant's act and the defendant appreciated that certainty.",
    "correct": "R v Woollin [1999]",
    "options": [
      "R v Woollin [1999]",
      "R v White [1910]",
      "R v Bowen [1996]",
      "R v Savage; DPP v Parmenter [1992]"
    ],
    "fun_fact": "This 1999 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-02",
    "subject": "Criminal Law",
    "precedent": "Indirect intention should be approached through virtual certainty rather than a mere high probability of the prohibited result.",
    "correct": "R v Nedrick [1986]",
    "options": [
      "R v Blaue [1975]",
      "R v Nedrick [1986]",
      "DPP v Majewski [1977]",
      "R v Jogee [2016]"
    ],
    "fun_fact": "This 1986 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-03",
    "subject": "Criminal Law",
    "precedent": "Subjective recklessness requires awareness of a risk and an unjustified decision to take it.",
    "correct": "R v Cunningham [1957]",
    "options": [
      "R v Pagett [1983]",
      "R v Kingston [1995]",
      "R v Cunningham [1957]",
      "R v Gnango [2011]"
    ],
    "fun_fact": "This 1957 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-04",
    "subject": "Criminal Law",
    "precedent": "A person is reckless only if aware of a risk and, in the circumstances known, it is unreasonable to take that risk.",
    "correct": "R v G [2003]",
    "options": [
      "R v Cheshire [1991]",
      "R v Hardie [1985]",
      "R v Rahman [2008]",
      "R v G [2003]"
    ],
    "fun_fact": "This 2003 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-05",
    "subject": "Criminal Law",
    "precedent": "Dishonesty is decided by finding the defendant's actual belief about the facts and then applying the objective standards of ordinary decent people.",
    "correct": "Ivey v Genting Casinos (UK) Ltd [2017]",
    "options": [
      "Ivey v Genting Casinos (UK) Ltd [2017]",
      "R v Jordan [1956]",
      "R v Quick [1973]",
      "Attorney General's Reference (No 3 of 1994) [1998]"
    ],
    "fun_fact": "This 2017 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-06",
    "subject": "Criminal Law",
    "precedent": "The former dishonesty test combined ordinary standards with awareness of dishonesty; its second limb was later disapproved in Ivey.",
    "correct": "R v Ghosh [1982]",
    "options": [
      "R v Smith [1959]",
      "R v Ghosh [1982]",
      "R v Sullivan [1984]",
      "R v Woollin [1999]"
    ],
    "fun_fact": "This 1982 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-07",
    "subject": "Criminal Law",
    "precedent": "Necessity is not a defence to intentionally killing an innocent person to preserve others.",
    "correct": "R v Dudley and Stephens [1884]",
    "options": [
      "R v Malcherek and Steel [1981]",
      "M'Naghten's Case [1843]",
      "R v Dudley and Stephens [1884]",
      "R v Nedrick [1986]"
    ],
    "fun_fact": "This 1884 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-08",
    "subject": "Criminal Law",
    "precedent": "A defendant who intended to poison his mother was not the factual cause of death because she died independently, but remained liable for attempt.",
    "correct": "R v White [1910]",
    "options": [
      "R v Kennedy (No 2) [2007]",
      "R v Windle [1952]",
      "R v Cunningham [1957]",
      "R v White [1910]"
    ],
    "fun_fact": "This 1910 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-09",
    "subject": "Criminal Law",
    "precedent": "The defendant must take the victim as found, including beliefs that lead the victim to refuse treatment.",
    "correct": "R v Blaue [1975]",
    "options": [
      "R v Blaue [1975]",
      "Environment Agency v Empress Car Co (Abertillery) Ltd [1999]",
      "R v Burgess [1991]",
      "R v G [2003]"
    ],
    "fun_fact": "This 1975 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-10",
    "subject": "Criminal Law",
    "precedent": "Reasonable defensive action by police did not break causation when the defendant used a hostage as a shield and prompted their response.",
    "correct": "R v Pagett [1983]",
    "options": [
      "R v Thabo Meli [1954]",
      "R v Pagett [1983]",
      "R v Byrne [1960]",
      "Ivey v Genting Casinos (UK) Ltd [2017]"
    ],
    "fun_fact": "This 1983 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-11",
    "subject": "Criminal Law",
    "precedent": "Negligent medical treatment breaks the chain only when so independent and potent that the defendant's contribution becomes insignificant.",
    "correct": "R v Cheshire [1991]",
    "options": [
      "R v Church [1966]",
      "R v Ahluwalia [1992]",
      "R v Cheshire [1991]",
      "R v Ghosh [1982]"
    ],
    "fun_fact": "This 1991 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-12",
    "subject": "Criminal Law",
    "precedent": "Palpably wrong medical treatment broke the chain where the original wound had largely healed and the treatment became the immediate cause of death.",
    "correct": "R v Jordan [1956]",
    "options": [
      "Fagan v Metropolitan Police Commissioner [1969]",
      "R v Thornton (No 2) [1996]",
      "R v Dudley and Stephens [1884]",
      "R v Jordan [1956]"
    ],
    "fun_fact": "This 1956 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-13",
    "subject": "Criminal Law",
    "precedent": "A substantial and operating original wound remained a legal cause despite poor handling and medical treatment.",
    "correct": "R v Smith [1959]",
    "options": [
      "R v Smith [1959]",
      "R v Miller [1983]",
      "DPP v Camplin [1978]",
      "R v White [1910]"
    ],
    "fun_fact": "This 1959 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-14",
    "subject": "Criminal Law",
    "precedent": "Switching off life support after lawful diagnosis of brain death did not break the causal chain from the defendants' attacks.",
    "correct": "R v Malcherek and Steel [1981]",
    "options": [
      "Stone and Dobinson [1977]",
      "R v Malcherek and Steel [1981]",
      "Attorney General for Jersey v Holley [2005]",
      "R v Blaue [1975]"
    ],
    "fun_fact": "This 1981 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-15",
    "subject": "Criminal Law",
    "precedent": "A fully informed adult's voluntary self-injection ordinarily breaks the chain from the person who supplied the drug.",
    "correct": "R v Kennedy (No 2) [2007]",
    "options": [
      "R v Pittwood [1902]",
      "R v Clegg [1995]",
      "R v Kennedy (No 2) [2007]",
      "R v Pagett [1983]"
    ],
    "fun_fact": "This 2007 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-16",
    "subject": "Criminal Law",
    "precedent": "Ordinary third-party acts or natural events may remain part of the causal setting rather than breaking liability for a state of affairs created by the defendant.",
    "correct": "Environment Agency v Empress Car Co (Abertillery) Ltd [1999]",
    "options": [
      "R v Gibbins and Proctor [1918]",
      "R v Gladstone Williams [1984]",
      "R v Cheshire [1991]",
      "Environment Agency v Empress Car Co (Abertillery) Ltd [1999]"
    ],
    "fun_fact": "This 1999 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-17",
    "subject": "Criminal Law",
    "precedent": "A planned sequence may be treated as one transaction where the defendants formed murderous intent before the act that in fact caused death.",
    "correct": "R v Thabo Meli [1954]",
    "options": [
      "R v Thabo Meli [1954]",
      "R v Larsonneur [1933]",
      "Beckford v R [1988]",
      "R v Jordan [1956]"
    ],
    "fun_fact": "This 1954 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-18",
    "subject": "Criminal Law",
    "precedent": "A defendant may be liable where a series of acts forms one transaction and the initial unlawful violence is followed by disposal causing death.",
    "correct": "R v Church [1966]",
    "options": [
      "Winzar v Chief Constable of Kent [1983]",
      "R v Church [1966]",
      "R v Owino [1996]",
      "R v Smith [1959]"
    ],
    "fun_fact": "This 1966 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-19",
    "subject": "Criminal Law",
    "precedent": "A continuing act can coincide with later-formed mens rea, making the offence complete when the defendant knowingly maintains the harmful state.",
    "correct": "Fagan v Metropolitan Police Commissioner [1969]",
    "options": [
      "Airedale NHS Trust v Bland [1993]",
      "R v Brown [1993]",
      "Fagan v Metropolitan Police Commissioner [1969]",
      "R v Malcherek and Steel [1981]"
    ],
    "fun_fact": "This 1969 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-20",
    "subject": "Criminal Law",
    "precedent": "One who accidentally creates a dangerous situation and becomes aware of it must take reasonable steps to avert the danger.",
    "correct": "R v Miller [1983]",
    "options": [
      "R v Howe [1987]",
      "R v Wilson [1996]",
      "R v Kennedy (No 2) [2007]",
      "R v Miller [1983]"
    ],
    "fun_fact": "This 1983 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-21",
    "subject": "Criminal Law",
    "precedent": "Assuming care of a vulnerable person can create a duty to act, and gross failure may support manslaughter.",
    "correct": "Stone and Dobinson [1977]",
    "options": [
      "Stone and Dobinson [1977]",
      "R v Gotts [1992]",
      "R v Dica [2004]",
      "Environment Agency v Empress Car Co (Abertillery) Ltd [1999]"
    ],
    "fun_fact": "This 1977 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-22",
    "subject": "Criminal Law",
    "precedent": "A contractual duty to operate a railway gate supplied the legal duty underlying liability for an omission.",
    "correct": "R v Pittwood [1902]",
    "options": [
      "R v Hasan [2005]",
      "R v Pittwood [1902]",
      "R v Clarence [1888]",
      "R v Thabo Meli [1954]"
    ],
    "fun_fact": "This 1902 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-23",
    "subject": "Criminal Law",
    "precedent": "A parent's deliberate failure to feed a child can constitute murder where the duty, intent and resulting death are proved.",
    "correct": "R v Gibbins and Proctor [1918]",
    "options": [
      "R v Graham [1982]",
      "R v Ireland [1998]",
      "R v Gibbins and Proctor [1918]",
      "R v Church [1966]"
    ],
    "fun_fact": "This 1918 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-24",
    "subject": "Criminal Law",
    "precedent": "A state-of-affairs offence was committed despite the defendant being brought into the country involuntarily by authorities.",
    "correct": "R v Larsonneur [1933]",
    "options": [
      "R v Bowen [1996]",
      "R v Burstow [1998]",
      "Fagan v Metropolitan Police Commissioner [1969]",
      "R v Larsonneur [1933]"
    ],
    "fun_fact": "This 1933 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-25",
    "subject": "Criminal Law",
    "precedent": "A person found drunk on a highway could commit the statutory offence even though police had carried him there from a hospital.",
    "correct": "Winzar v Chief Constable of Kent [1983]",
    "options": [
      "Winzar v Chief Constable of Kent [1983]",
      "DPP v Majewski [1977]",
      "R v Venna [1976]",
      "R v Miller [1983]"
    ],
    "fun_fact": "This 1983 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-26",
    "subject": "Criminal Law",
    "precedent": "Lawful withdrawal of futile life-sustaining treatment was treated as an omission and could be authorised in the patient's best interests.",
    "correct": "Airedale NHS Trust v Bland [1993]",
    "options": [
      "R v Kingston [1995]",
      "Airedale NHS Trust v Bland [1993]",
      "R v Savage; DPP v Parmenter [1992]",
      "Stone and Dobinson [1977]"
    ],
    "fun_fact": "This 1993 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-27",
    "subject": "Criminal Law",
    "precedent": "Duress is no defence to murder, whether the accused acts as principal or secondary party.",
    "correct": "R v Howe [1987]",
    "options": [
      "R v Hardie [1985]",
      "R v Jogee [2016]",
      "R v Howe [1987]",
      "R v Pittwood [1902]"
    ],
    "fun_fact": "This 1987 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-28",
    "subject": "Criminal Law",
    "precedent": "Duress is unavailable to attempted murder because it would be anomalous to allow it where murder itself excludes the defence.",
    "correct": "R v Gotts [1992]",
    "options": [
      "R v Quick [1973]",
      "R v Gnango [2011]",
      "R v Gibbins and Proctor [1918]",
      "R v Gotts [1992]"
    ],
    "fun_fact": "This 1992 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-29",
    "subject": "Criminal Law",
    "precedent": "Duress is denied where the defendant foresaw, or ought reasonably to have foreseen, exposure to coercion through voluntary criminal association.",
    "correct": "R v Hasan [2005]",
    "options": [
      "R v Hasan [2005]",
      "R v Sullivan [1984]",
      "R v Rahman [2008]",
      "R v Larsonneur [1933]"
    ],
    "fun_fact": "This 2005 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-30",
    "subject": "Criminal Law",
    "precedent": "Duress requires a reasonable belief in threats and asks whether a sober person of reasonable firmness sharing relevant characteristics would have yielded.",
    "correct": "R v Graham [1982]",
    "options": [
      "M'Naghten's Case [1843]",
      "R v Graham [1982]",
      "Attorney General's Reference (No 3 of 1994) [1998]",
      "Winzar v Chief Constable of Kent [1983]"
    ],
    "fun_fact": "This 1982 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-31",
    "subject": "Criminal Law",
    "precedent": "Only characteristics affecting the gravity of a threat or ability to resist may inform the reasonable-firmness limb of duress.",
    "correct": "R v Bowen [1996]",
    "options": [
      "R v Windle [1952]",
      "R v Woollin [1999]",
      "R v Bowen [1996]",
      "Airedale NHS Trust v Bland [1993]"
    ],
    "fun_fact": "This 1996 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-32",
    "subject": "Criminal Law",
    "precedent": "Voluntary intoxication is no defence to a basic-intent offence because becoming intoxicated supplies the necessary culpability.",
    "correct": "DPP v Majewski [1977]",
    "options": [
      "R v Burgess [1991]",
      "R v Nedrick [1986]",
      "R v Howe [1987]",
      "DPP v Majewski [1977]"
    ],
    "fun_fact": "This 1977 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-33",
    "subject": "Criminal Law",
    "precedent": "Involuntary intoxication does not excuse an offence if the defendant nevertheless formed the required mens rea.",
    "correct": "R v Kingston [1995]",
    "options": [
      "R v Kingston [1995]",
      "R v Byrne [1960]",
      "R v Cunningham [1957]",
      "R v Gotts [1992]"
    ],
    "fun_fact": "This 1995 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-34",
    "subject": "Criminal Law",
    "precedent": "Taking a sedative for a calming purpose was not treated like reckless voluntary intoxication when its unexpected effect removed mens rea.",
    "correct": "R v Hardie [1985]",
    "options": [
      "R v Ahluwalia [1992]",
      "R v Hardie [1985]",
      "R v G [2003]",
      "R v Hasan [2005]"
    ],
    "fun_fact": "This 1985 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-35",
    "subject": "Criminal Law",
    "precedent": "Hypoglycaemia caused by insulin may support automatism because it arises from an external factor.",
    "correct": "R v Quick [1973]",
    "options": [
      "R v Thornton (No 2) [1996]",
      "Ivey v Genting Casinos (UK) Ltd [2017]",
      "R v Quick [1973]",
      "R v Graham [1982]"
    ],
    "fun_fact": "This 1973 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-36",
    "subject": "Criminal Law",
    "precedent": "An epileptic seizure stems from an internal condition and therefore falls under insanity rather than non-insane automatism.",
    "correct": "R v Sullivan [1984]",
    "options": [
      "DPP v Camplin [1978]",
      "R v Ghosh [1982]",
      "R v Bowen [1996]",
      "R v Sullivan [1984]"
    ],
    "fun_fact": "This 1984 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-37",
    "subject": "Criminal Law",
    "precedent": "Insanity requires a defect of reason from disease of the mind causing ignorance of the nature and quality of the act or that it was legally wrong.",
    "correct": "M'Naghten's Case [1843]",
    "options": [
      "M'Naghten's Case [1843]",
      "Attorney General for Jersey v Holley [2005]",
      "R v Dudley and Stephens [1884]",
      "DPP v Majewski [1977]"
    ],
    "fun_fact": "This 1843 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-38",
    "subject": "Criminal Law",
    "precedent": "For insanity, knowing an act was wrong meant knowing it was contrary to law, as the defendant's own words demonstrated.",
    "correct": "R v Windle [1952]",
    "options": [
      "R v Clegg [1995]",
      "R v Windle [1952]",
      "R v White [1910]",
      "R v Kingston [1995]"
    ],
    "fun_fact": "This 1952 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-39",
    "subject": "Criminal Law",
    "precedent": "Sleepwalking caused by an internal disorder was classified as insanity rather than automatism.",
    "correct": "R v Burgess [1991]",
    "options": [
      "R v Gladstone Williams [1984]",
      "R v Blaue [1975]",
      "R v Burgess [1991]",
      "R v Hardie [1985]"
    ],
    "fun_fact": "This 1991 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-40",
    "subject": "Criminal Law",
    "precedent": "Abnormality of mental functioning can affect the ability to exercise self-control; the case shaped the modern diminished-responsibility doctrine.",
    "correct": "R v Byrne [1960]",
    "options": [
      "Beckford v R [1988]",
      "R v Pagett [1983]",
      "R v Quick [1973]",
      "R v Byrne [1960]"
    ],
    "fun_fact": "This 1960 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-41",
    "subject": "Criminal Law",
    "precedent": "A delayed response to prolonged abuse could not fit the old suddenness rule for provocation but might support diminished responsibility.",
    "correct": "R v Ahluwalia [1992]",
    "options": [
      "R v Ahluwalia [1992]",
      "R v Owino [1996]",
      "R v Cheshire [1991]",
      "R v Sullivan [1984]"
    ],
    "fun_fact": "This 1992 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-42",
    "subject": "Criminal Law",
    "precedent": "Evidence of battered-woman syndrome could be relevant to diminished responsibility and to assessing characteristics under the former provocation defence.",
    "correct": "R v Thornton (No 2) [1996]",
    "options": [
      "R v Brown [1993]",
      "R v Thornton (No 2) [1996]",
      "R v Jordan [1956]",
      "M'Naghten's Case [1843]"
    ],
    "fun_fact": "This 1996 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-43",
    "subject": "Criminal Law",
    "precedent": "Under the former provocation defence, the reasonable-person standard could reflect the defendant's age and sex when assessing the gravity of provocation and self-control.",
    "correct": "DPP v Camplin [1978]",
    "options": [
      "R v Wilson [1996]",
      "R v Smith [1959]",
      "DPP v Camplin [1978]",
      "R v Windle [1952]"
    ],
    "fun_fact": "This 1978 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-44",
    "subject": "Criminal Law",
    "precedent": "The former provocation defence used a uniform standard of self-control while relevant characteristics could affect the gravity of the provocation.",
    "correct": "Attorney General for Jersey v Holley [2005]",
    "options": [
      "R v Dica [2004]",
      "R v Malcherek and Steel [1981]",
      "R v Burgess [1991]",
      "Attorney General for Jersey v Holley [2005]"
    ],
    "fun_fact": "This 2005 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-45",
    "subject": "Criminal Law",
    "precedent": "Using excessive force in self-defence could not reduce murder to manslaughter under the law then applicable.",
    "correct": "R v Clegg [1995]",
    "options": [
      "R v Clegg [1995]",
      "R v Clarence [1888]",
      "R v Kennedy (No 2) [2007]",
      "R v Byrne [1960]"
    ],
    "fun_fact": "This 1995 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-46",
    "subject": "Criminal Law",
    "precedent": "Self-defence is assessed on facts as the defendant honestly believed them, even when that belief was mistaken.",
    "correct": "R v Gladstone Williams [1984]",
    "options": [
      "R v Ireland [1998]",
      "R v Gladstone Williams [1984]",
      "Environment Agency v Empress Car Co (Abertillery) Ltd [1999]",
      "R v Ahluwalia [1992]"
    ],
    "fun_fact": "This 1984 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-47",
    "subject": "Criminal Law",
    "precedent": "A person may use reasonable force in response to an honestly perceived imminent attack and need not wait to be struck.",
    "correct": "Beckford v R [1988]",
    "options": [
      "R v Burstow [1998]",
      "R v Thabo Meli [1954]",
      "Beckford v R [1988]",
      "R v Thornton (No 2) [1996]"
    ],
    "fun_fact": "This 1988 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-48",
    "subject": "Criminal Law",
    "precedent": "Defensive force must be reasonable in the circumstances as the defendant honestly believed them to be.",
    "correct": "R v Owino [1996]",
    "options": [
      "R v Venna [1976]",
      "R v Church [1966]",
      "DPP v Camplin [1978]",
      "R v Owino [1996]"
    ],
    "fun_fact": "This 1996 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-49",
    "subject": "Criminal Law",
    "precedent": "Consent did not excuse actual bodily harm intentionally inflicted during sadomasochistic activity outside a recognised exception.",
    "correct": "R v Brown [1993]",
    "options": [
      "R v Brown [1993]",
      "R v Savage; DPP v Parmenter [1992]",
      "Fagan v Metropolitan Police Commissioner [1969]",
      "Attorney General for Jersey v Holley [2005]"
    ],
    "fun_fact": "This 1993 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-50",
    "subject": "Criminal Law",
    "precedent": "Consensual branding between spouses was treated as analogous to tattooing and did not justify criminal intervention.",
    "correct": "R v Wilson [1996]",
    "options": [
      "R v Jogee [2016]",
      "R v Wilson [1996]",
      "R v Miller [1983]",
      "R v Clegg [1995]"
    ],
    "fun_fact": "This 1996 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-51",
    "subject": "Criminal Law",
    "precedent": "A person may consent to the risk of sexually transmitted infection, but knowing reckless transmission without informed consent can amount to an offence.",
    "correct": "R v Dica [2004]",
    "options": [
      "R v Gnango [2011]",
      "Stone and Dobinson [1977]",
      "R v Dica [2004]",
      "R v Gladstone Williams [1984]"
    ],
    "fun_fact": "This 2004 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-52",
    "subject": "Criminal Law",
    "precedent": "A historical marital-transmission decision adopted a narrow view of consent and infliction that later authority rejected.",
    "correct": "R v Clarence [1888]",
    "options": [
      "R v Rahman [2008]",
      "R v Pittwood [1902]",
      "Beckford v R [1988]",
      "R v Clarence [1888]"
    ],
    "fun_fact": "This 1888 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-53",
    "subject": "Criminal Law",
    "precedent": "Silent telephone calls can amount to an assault where they cause the victim to apprehend immediate unlawful violence.",
    "correct": "R v Ireland [1998]",
    "options": [
      "R v Ireland [1998]",
      "Attorney General's Reference (No 3 of 1994) [1998]",
      "R v Gibbins and Proctor [1918]",
      "R v Owino [1996]"
    ],
    "fun_fact": "This 1998 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-54",
    "subject": "Criminal Law",
    "precedent": "Psychiatric injury can be bodily harm, and infliction does not require a direct physical application of force.",
    "correct": "R v Burstow [1998]",
    "options": [
      "R v Woollin [1999]",
      "R v Burstow [1998]",
      "R v Larsonneur [1933]",
      "R v Brown [1993]"
    ],
    "fun_fact": "This 1998 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-55",
    "subject": "Criminal Law",
    "precedent": "Recklessness is sufficient mens rea for assault occasioning actual bodily harm.",
    "correct": "R v Venna [1976]",
    "options": [
      "R v Nedrick [1986]",
      "Winzar v Chief Constable of Kent [1983]",
      "R v Venna [1976]",
      "R v Wilson [1996]"
    ],
    "fun_fact": "This 1976 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-56",
    "subject": "Criminal Law",
    "precedent": "Section 47 requires mens rea only for the assault or battery, while section 20 requires foresight of some physical harm.",
    "correct": "R v Savage; DPP v Parmenter [1992]",
    "options": [
      "R v Cunningham [1957]",
      "Airedale NHS Trust v Bland [1993]",
      "R v Dica [2004]",
      "R v Savage; DPP v Parmenter [1992]"
    ],
    "fun_fact": "This 1992 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-57",
    "subject": "Criminal Law",
    "precedent": "Secondary liability requires intentional assistance or encouragement; foresight is evidence of intent, not an independent rule of guilt.",
    "correct": "R v Jogee [2016]",
    "options": [
      "R v Jogee [2016]",
      "R v G [2003]",
      "R v Howe [1987]",
      "R v Clarence [1888]"
    ],
    "fun_fact": "This 2016 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-58",
    "subject": "Criminal Law",
    "precedent": "Participants in a planned exchange of gunfire could be liable for the death of an innocent bystander through joint principles and transferred malice.",
    "correct": "R v Gnango [2011]",
    "options": [
      "Ivey v Genting Casinos (UK) Ltd [2017]",
      "R v Gnango [2011]",
      "R v Gotts [1992]",
      "R v Ireland [1998]"
    ],
    "fun_fact": "This 2011 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-59",
    "subject": "Criminal Law",
    "precedent": "A secondary party may be liable for a collateral killing if the necessary intent is proved, even where the principal uses a different weapon or manner.",
    "correct": "R v Rahman [2008]",
    "options": [
      "R v Ghosh [1982]",
      "R v Hasan [2005]",
      "R v Rahman [2008]",
      "R v Burstow [1998]"
    ],
    "fun_fact": "This 2008 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "criminal-60",
    "subject": "Criminal Law",
    "precedent": "A defendant who injured a pregnant woman could be liable for manslaughter when the child was later born alive and died from those injuries, without transferred intent to a foetus.",
    "correct": "Attorney General's Reference (No 3 of 1994) [1998]",
    "options": [
      "R v Dudley and Stephens [1884]",
      "R v Graham [1982]",
      "R v Venna [1976]",
      "Attorney General's Reference (No 3 of 1994) [1998]"
    ],
    "fun_fact": "This 1998 decision remains a familiar criminal law teaching authority."
  },
  {
    "id": "land-01",
    "subject": "Land Law",
    "precedent": "An arrangement granting exclusive possession for a term at rent is ordinarily a tenancy regardless of the label chosen by the parties.",
    "correct": "Street v Mountford [1985]",
    "options": [
      "Street v Mountford [1985]",
      "Stack v Dowden [2007]",
      "Wheeldon v Burrows [1879]",
      "Target Holdings Ltd v Priestley [1999]"
    ],
    "fun_fact": "This 1985 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-02",
    "subject": "Land Law",
    "precedent": "Sham sharing clauses were disregarded where a couple in reality enjoyed exclusive possession of a small flat.",
    "correct": "Antoniades v Villiers [1990]",
    "options": [
      "Jones v Kernott [2011]",
      "Antoniades v Villiers [1990]",
      "Wright v Macadam [1949]",
      "Yaxley v Gotts [2000]"
    ],
    "fun_fact": "This 1990 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-03",
    "subject": "Land Law",
    "precedent": "Separate agreements made at different times with occupiers who had no right to occupy collectively created licences rather than a joint tenancy.",
    "correct": "AG Securities v Vaughan [1990]",
    "options": [
      "Lloyds Bank plc v Rosset [1991]",
      "Re Ellenborough Park [1956]",
      "AG Securities v Vaughan [1990]",
      "Bannister v Bannister [1948]"
    ],
    "fun_fact": "This 1990 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-04",
    "subject": "Land Law",
    "precedent": "A contractual tenancy can exist between landlord and occupier even though the landlord lacks a proprietary estate from which to grant it.",
    "correct": "Bruton v London & Quadrant Housing Trust [2000]",
    "options": [
      "Burns v Burns [1984]",
      "Regency Villas Title Ltd v Diamond Resorts (Europe) Ltd [2018]",
      "Rochefoucauld v Boustead [1897]",
      "Bruton v London & Quadrant Housing Trust [2000]"
    ],
    "fun_fact": "This 2000 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-05",
    "subject": "Land Law",
    "precedent": "A lease must have a term certain at its outset; duration until land is needed for a purpose was uncertain.",
    "correct": "Prudential Assurance Co Ltd v London Residuary Body [1992]",
    "options": [
      "Prudential Assurance Co Ltd v London Residuary Body [1992]",
      "Oxley v Hiscock [2004]",
      "Pwllbach Colliery Co Ltd v Woodman [1915]",
      "Mortgage Corporation v Shaire [2001]"
    ],
    "fun_fact": "This 1992 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-06",
    "subject": "Land Law",
    "precedent": "An apparently uncertain periodic arrangement could take effect through the old rule converting it into a tenancy for life, now treated as a 90-year term.",
    "correct": "Berrisford v Mexfield Housing Co-operative Ltd [2011]",
    "options": [
      "Williams & Glyn's Bank Ltd v Boland [1981]",
      "Berrisford v Mexfield Housing Co-operative Ltd [2011]",
      "Tulk v Moxhay [1848]",
      "Street v Mountford [1985]"
    ],
    "fun_fact": "This 2011 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-07",
    "subject": "Land Law",
    "precedent": "Rent is not essential to a lease, but an agreement lacking exclusive possession and proprietary intention may remain a licence.",
    "correct": "Ashburn Anstalt v Arnold [1989]",
    "options": [
      "City of London Building Society v Flegg [1988]",
      "Rhone v Stephens [1994]",
      "Ashburn Anstalt v Arnold [1989]",
      "Antoniades v Villiers [1990]"
    ],
    "fun_fact": "This 1989 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-08",
    "subject": "Land Law",
    "precedent": "For jointly owned family homes, equity normally follows the legal title unless the parties' whole course of conduct shows a different common intention.",
    "correct": "Stack v Dowden [2007]",
    "options": [
      "Abbey National Building Society v Cann [1991]",
      "Austerberry v Oldham Corp [1885]",
      "AG Securities v Vaughan [1990]",
      "Stack v Dowden [2007]"
    ],
    "fun_fact": "This 2007 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-09",
    "subject": "Land Law",
    "precedent": "Where shared intentions about beneficial ownership later change, the court may infer or, if necessary, impute shares that are fair from the parties' dealings.",
    "correct": "Jones v Kernott [2011]",
    "options": [
      "Jones v Kernott [2011]",
      "National Provincial Bank Ltd v Ainsworth [1965]",
      "Halsall v Brizell [1957]",
      "Bruton v London & Quadrant Housing Trust [2000]"
    ],
    "fun_fact": "This 2011 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-10",
    "subject": "Land Law",
    "precedent": "A common-intention constructive trust may arise from an express shared intention plus detriment or from direct contributions supporting an inferred intention.",
    "correct": "Lloyds Bank plc v Rosset [1991]",
    "options": [
      "Chhokar v Chhokar [1984]",
      "Lloyds Bank plc v Rosset [1991]",
      "Federated Homes Ltd v Mill Lodge Properties Ltd [1980]",
      "Prudential Assurance Co Ltd v London Residuary Body [1992]"
    ],
    "fun_fact": "This 1991 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-11",
    "subject": "Land Law",
    "precedent": "Domestic work and household spending alone did not establish a beneficial share where there was no agreement or direct contribution to acquisition.",
    "correct": "Burns v Burns [1984]",
    "options": [
      "Link Lending Ltd v Bustard [2010]",
      "London County Council v Allen [1914]",
      "Burns v Burns [1984]",
      "Berrisford v Mexfield Housing Co-operative Ltd [2011]"
    ],
    "fun_fact": "This 1984 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-12",
    "subject": "Land Law",
    "precedent": "Where parties intended shared ownership but fixed no proportions, the court assessed shares from their whole course of dealing.",
    "correct": "Oxley v Hiscock [2004]",
    "options": [
      "Hodgson v Marks [1971]",
      "King v David Allen & Sons, Billposting Ltd [1916]",
      "Ashburn Anstalt v Arnold [1989]",
      "Oxley v Hiscock [2004]"
    ],
    "fun_fact": "This 2004 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-13",
    "subject": "Land Law",
    "precedent": "A beneficiary in actual occupation held an overriding interest binding a bank that took a mortgage over the registered home.",
    "correct": "Williams & Glyn's Bank Ltd v Boland [1981]",
    "options": [
      "Williams & Glyn's Bank Ltd v Boland [1981]",
      "Midland Bank Trust Co Ltd v Green [1981]",
      "Binions v Evans [1972]",
      "Stack v Dowden [2007]"
    ],
    "fun_fact": "This 1981 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-14",
    "subject": "Land Law",
    "precedent": "A purchaser paying two trustees overreached beneficial interests into the proceeds, so actual occupation did not preserve priority against the mortgage.",
    "correct": "City of London Building Society v Flegg [1988]",
    "options": [
      "Kingsnorth Finance Co Ltd v Tizard [1986]",
      "City of London Building Society v Flegg [1988]",
      "Inwards v Baker [1965]",
      "Jones v Kernott [2011]"
    ],
    "fun_fact": "This 1988 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-15",
    "subject": "Land Law",
    "precedent": "Acquisition and mortgage formed one indivisible transaction, leaving no moment for the occupier's interest to gain priority over the lender.",
    "correct": "Abbey National Building Society v Cann [1991]",
    "options": [
      "Hunt v Luck [1902]",
      "Ives (ER) Investment Ltd v High [1967]",
      "Abbey National Building Society v Cann [1991]",
      "Lloyds Bank plc v Rosset [1991]"
    ],
    "fun_fact": "This 1991 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-16",
    "subject": "Land Law",
    "precedent": "A deserted wife's personal right to occupy lacked the certainty and proprietary character needed to bind third parties as an equitable interest.",
    "correct": "National Provincial Bank Ltd v Ainsworth [1965]",
    "options": [
      "Bernstein of Leigh (Baron) v Skyviews & General Ltd [1978]",
      "Crabb v Arun District Council [1976]",
      "Burns v Burns [1984]",
      "National Provincial Bank Ltd v Ainsworth [1965]"
    ],
    "fun_fact": "This 1965 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-17",
    "subject": "Land Law",
    "precedent": "A spouse temporarily absent to give birth remained in actual occupation where belongings and continuing residence connected her to the property.",
    "correct": "Chhokar v Chhokar [1984]",
    "options": [
      "Chhokar v Chhokar [1984]",
      "Powell v McFarlane [1977]",
      "Taylors Fashions Ltd v Liverpool Victoria Trustees Co Ltd [1982]",
      "Oxley v Hiscock [2004]"
    ],
    "fun_fact": "This 1984 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-18",
    "subject": "Land Law",
    "precedent": "A person detained away from home may remain in actual occupation when absence is involuntary and continuing links show persistent residence.",
    "correct": "Link Lending Ltd v Bustard [2010]",
    "options": [
      "JA Pye (Oxford) Ltd v Graham [2003]",
      "Link Lending Ltd v Bustard [2010]",
      "Walsh v Lonsdale [1882]",
      "Williams & Glyn's Bank Ltd v Boland [1981]"
    ],
    "fun_fact": "This 2010 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-19",
    "subject": "Land Law",
    "precedent": "A transfer obtained on an understanding that the transferor retained beneficial ownership gave rise to a resulting trust that bound a later disponee.",
    "correct": "Hodgson v Marks [1971]",
    "options": [
      "Wheeldon v Burrows [1879]",
      "Firstpost Homes Ltd v Johnson [1995]",
      "Hodgson v Marks [1971]",
      "City of London Building Society v Flegg [1988]"
    ],
    "fun_fact": "This 1971 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-20",
    "subject": "Land Law",
    "precedent": "A purchaser for money or money's worth can take free of an unregistered land charge even with actual knowledge of it.",
    "correct": "Midland Bank Trust Co Ltd v Green [1981]",
    "options": [
      "Wright v Macadam [1949]",
      "Record v Bell [1991]",
      "Abbey National Building Society v Cann [1991]",
      "Midland Bank Trust Co Ltd v Green [1981]"
    ],
    "fun_fact": "This 1981 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-21",
    "subject": "Land Law",
    "precedent": "A lender was fixed with notice of a wife's occupation where a proper inspection and inquiry would have revealed her equitable interest.",
    "correct": "Kingsnorth Finance Co Ltd v Tizard [1986]",
    "options": [
      "Kingsnorth Finance Co Ltd v Tizard [1986]",
      "Re Ellenborough Park [1956]",
      "Target Holdings Ltd v Priestley [1999]",
      "National Provincial Bank Ltd v Ainsworth [1965]"
    ],
    "fun_fact": "This 1986 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-22",
    "subject": "Land Law",
    "precedent": "A purchaser who discovers another person's occupation must inquire into that occupier's rights and is affected by what reasonable inquiry would reveal.",
    "correct": "Hunt v Luck [1902]",
    "options": [
      "Regency Villas Title Ltd v Diamond Resorts (Europe) Ltd [2018]",
      "Hunt v Luck [1902]",
      "Yaxley v Gotts [2000]",
      "Chhokar v Chhokar [1984]"
    ],
    "fun_fact": "This 1902 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-23",
    "subject": "Land Law",
    "precedent": "Land ownership extends only to such airspace as is reasonably necessary for ordinary use and enjoyment, not indefinitely upward.",
    "correct": "Bernstein of Leigh (Baron) v Skyviews & General Ltd [1978]",
    "options": [
      "Pwllbach Colliery Co Ltd v Woodman [1915]",
      "Bannister v Bannister [1948]",
      "Bernstein of Leigh (Baron) v Skyviews & General Ltd [1978]",
      "Link Lending Ltd v Bustard [2010]"
    ],
    "fun_fact": "This 1978 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-24",
    "subject": "Land Law",
    "precedent": "Adverse possession requires factual possession and an intention, for the time being, to possess the land to the exclusion of the world.",
    "correct": "Powell v McFarlane [1977]",
    "options": [
      "Tulk v Moxhay [1848]",
      "Rochefoucauld v Boustead [1897]",
      "Hodgson v Marks [1971]",
      "Powell v McFarlane [1977]"
    ],
    "fun_fact": "This 1977 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-25",
    "subject": "Land Law",
    "precedent": "Control of land combined with an intention to possess, not an intention to own, can establish adverse possession.",
    "correct": "JA Pye (Oxford) Ltd v Graham [2003]",
    "options": [
      "JA Pye (Oxford) Ltd v Graham [2003]",
      "Rhone v Stephens [1994]",
      "Mortgage Corporation v Shaire [2001]",
      "Midland Bank Trust Co Ltd v Green [1981]"
    ],
    "fun_fact": "This 2003 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-26",
    "subject": "Land Law",
    "precedent": "On sale of part, continuous and apparent quasi-easements necessary for reasonable enjoyment may pass to the buyer as implied grants.",
    "correct": "Wheeldon v Burrows [1879]",
    "options": [
      "Austerberry v Oldham Corp [1885]",
      "Wheeldon v Burrows [1879]",
      "Street v Mountford [1985]",
      "Kingsnorth Finance Co Ltd v Tizard [1986]"
    ],
    "fun_fact": "This 1879 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-27",
    "subject": "Land Law",
    "precedent": "Section 62 can transform a prior permissive use into a legal easement on conveyance where statutory conditions are met.",
    "correct": "Wright v Macadam [1949]",
    "options": [
      "Halsall v Brizell [1957]",
      "Antoniades v Villiers [1990]",
      "Wright v Macadam [1949]",
      "Hunt v Luck [1902]"
    ],
    "fun_fact": "This 1949 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-28",
    "subject": "Land Law",
    "precedent": "An easement requires dominant and servient land, accommodation of the dominant tenement, different owners or occupiers, and a right capable of grant.",
    "correct": "Re Ellenborough Park [1956]",
    "options": [
      "Federated Homes Ltd v Mill Lodge Properties Ltd [1980]",
      "AG Securities v Vaughan [1990]",
      "Bernstein of Leigh (Baron) v Skyviews & General Ltd [1978]",
      "Re Ellenborough Park [1956]"
    ],
    "fun_fact": "This 1956 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-29",
    "subject": "Land Law",
    "precedent": "Rights to use recreational facilities can be easements if sufficiently definite and connected with normal enjoyment of the dominant land.",
    "correct": "Regency Villas Title Ltd v Diamond Resorts (Europe) Ltd [2018]",
    "options": [
      "Regency Villas Title Ltd v Diamond Resorts (Europe) Ltd [2018]",
      "London County Council v Allen [1914]",
      "Bruton v London & Quadrant Housing Trust [2000]",
      "Powell v McFarlane [1977]"
    ],
    "fun_fact": "This 2018 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-30",
    "subject": "Land Law",
    "precedent": "An easement of necessity arises only from strict necessity, while common intention depends on the purpose objectively shared at the grant.",
    "correct": "Pwllbach Colliery Co Ltd v Woodman [1915]",
    "options": [
      "King v David Allen & Sons, Billposting Ltd [1916]",
      "Pwllbach Colliery Co Ltd v Woodman [1915]",
      "Prudential Assurance Co Ltd v London Residuary Body [1992]",
      "JA Pye (Oxford) Ltd v Graham [2003]"
    ],
    "fun_fact": "This 1915 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-31",
    "subject": "Land Law",
    "precedent": "Equity may enforce a restrictive covenant against a successor who takes land with notice even though the burden does not run at common law.",
    "correct": "Tulk v Moxhay [1848]",
    "options": [
      "Binions v Evans [1972]",
      "Berrisford v Mexfield Housing Co-operative Ltd [2011]",
      "Tulk v Moxhay [1848]",
      "Wheeldon v Burrows [1879]"
    ],
    "fun_fact": "This 1848 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-32",
    "subject": "Land Law",
    "precedent": "The burden of a positive freehold covenant does not run merely because the successor enjoys the land; benefit and burden is confined to a genuine choice tied to the benefit.",
    "correct": "Rhone v Stephens [1994]",
    "options": [
      "Inwards v Baker [1965]",
      "Ashburn Anstalt v Arnold [1989]",
      "Wright v Macadam [1949]",
      "Rhone v Stephens [1994]"
    ],
    "fun_fact": "This 1994 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-33",
    "subject": "Land Law",
    "precedent": "The burden of a positive covenant does not run with freehold land at common law.",
    "correct": "Austerberry v Oldham Corp [1885]",
    "options": [
      "Austerberry v Oldham Corp [1885]",
      "Ives (ER) Investment Ltd v High [1967]",
      "Stack v Dowden [2007]",
      "Re Ellenborough Park [1956]"
    ],
    "fun_fact": "This 1885 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-34",
    "subject": "Land Law",
    "precedent": "A successor who chooses to take a directly linked benefit may have to accept the corresponding burden of contributing to it.",
    "correct": "Halsall v Brizell [1957]",
    "options": [
      "Crabb v Arun District Council [1976]",
      "Halsall v Brizell [1957]",
      "Jones v Kernott [2011]",
      "Regency Villas Title Ltd v Diamond Resorts (Europe) Ltd [2018]"
    ],
    "fun_fact": "This 1957 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-35",
    "subject": "Land Law",
    "precedent": "A covenant's benefit may be statutorily annexed to each part of identified benefited land without express words addressing every parcel.",
    "correct": "Federated Homes Ltd v Mill Lodge Properties Ltd [1980]",
    "options": [
      "Taylors Fashions Ltd v Liverpool Victoria Trustees Co Ltd [1982]",
      "Lloyds Bank plc v Rosset [1991]",
      "Federated Homes Ltd v Mill Lodge Properties Ltd [1980]",
      "Pwllbach Colliery Co Ltd v Woodman [1915]"
    ],
    "fun_fact": "This 1980 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-36",
    "subject": "Land Law",
    "precedent": "The benefit of a restrictive covenant could not be annexed where the covenantee held no land capable of benefiting.",
    "correct": "London County Council v Allen [1914]",
    "options": [
      "Walsh v Lonsdale [1882]",
      "Burns v Burns [1984]",
      "Tulk v Moxhay [1848]",
      "London County Council v Allen [1914]"
    ],
    "fun_fact": "This 1914 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-37",
    "subject": "Land Law",
    "precedent": "A purely contractual licence to display advertising did not bind a later purchaser of the land.",
    "correct": "King v David Allen & Sons, Billposting Ltd [1916]",
    "options": [
      "King v David Allen & Sons, Billposting Ltd [1916]",
      "Firstpost Homes Ltd v Johnson [1995]",
      "Oxley v Hiscock [2004]",
      "Rhone v Stephens [1994]"
    ],
    "fun_fact": "This 1916 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-38",
    "subject": "Land Law",
    "precedent": "A purchaser who acquired property cheaply after expressly promising to respect an occupier's right held the property subject to a constructive trust.",
    "correct": "Binions v Evans [1972]",
    "options": [
      "Record v Bell [1991]",
      "Binions v Evans [1972]",
      "Williams & Glyn's Bank Ltd v Boland [1981]",
      "Austerberry v Oldham Corp [1885]"
    ],
    "fun_fact": "This 1972 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-39",
    "subject": "Land Law",
    "precedent": "An owner who encouraged his son to build a home on the land could not later insist on strict title after the son relied on that assurance.",
    "correct": "Inwards v Baker [1965]",
    "options": [
      "Target Holdings Ltd v Priestley [1999]",
      "City of London Building Society v Flegg [1988]",
      "Inwards v Baker [1965]",
      "Halsall v Brizell [1957]"
    ],
    "fun_fact": "This 1965 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-40",
    "subject": "Land Law",
    "precedent": "A purchaser who took with the benefit of access arrangements and an express undertaking was bound in equity to respect the neighbour's right.",
    "correct": "Ives (ER) Investment Ltd v High [1967]",
    "options": [
      "Yaxley v Gotts [2000]",
      "Abbey National Building Society v Cann [1991]",
      "Federated Homes Ltd v Mill Lodge Properties Ltd [1980]",
      "Ives (ER) Investment Ltd v High [1967]"
    ],
    "fun_fact": "This 1967 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-41",
    "subject": "Land Law",
    "precedent": "An owner who encouraged reliance on an expected access right could be estopped from denying it when the neighbour acted to his detriment.",
    "correct": "Crabb v Arun District Council [1976]",
    "options": [
      "Crabb v Arun District Council [1976]",
      "Bannister v Bannister [1948]",
      "National Provincial Bank Ltd v Ainsworth [1965]",
      "London County Council v Allen [1914]"
    ],
    "fun_fact": "This 1976 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-42",
    "subject": "Land Law",
    "precedent": "Proprietary estoppel turns on whether, in all the circumstances, it is unconscionable to depart from an encouraged assumption.",
    "correct": "Taylors Fashions Ltd v Liverpool Victoria Trustees Co Ltd [1982]",
    "options": [
      "Rochefoucauld v Boustead [1897]",
      "Taylors Fashions Ltd v Liverpool Victoria Trustees Co Ltd [1982]",
      "Chhokar v Chhokar [1984]",
      "King v David Allen & Sons, Billposting Ltd [1916]"
    ],
    "fun_fact": "This 1982 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-43",
    "subject": "Land Law",
    "precedent": "A specifically enforceable agreement for a lease is treated in equity as if the lease had been granted, subject to equitable terms.",
    "correct": "Walsh v Lonsdale [1882]",
    "options": [
      "Mortgage Corporation v Shaire [2001]",
      "Link Lending Ltd v Bustard [2010]",
      "Walsh v Lonsdale [1882]",
      "Binions v Evans [1972]"
    ],
    "fun_fact": "This 1882 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-44",
    "subject": "Land Law",
    "precedent": "Section 2 requires all expressly agreed terms of a land-sale contract to appear in one signed document or in exchanged counterparts.",
    "correct": "Firstpost Homes Ltd v Johnson [1995]",
    "options": [
      "Street v Mountford [1985]",
      "Hodgson v Marks [1971]",
      "Inwards v Baker [1965]",
      "Firstpost Homes Ltd v Johnson [1995]"
    ],
    "fun_fact": "This 1995 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-45",
    "subject": "Land Law",
    "precedent": "A land contract did not fail section 2 merely because an implied term was not written; the statute targets expressly agreed terms.",
    "correct": "Record v Bell [1991]",
    "options": [
      "Record v Bell [1991]",
      "Antoniades v Villiers [1990]",
      "Midland Bank Trust Co Ltd v Green [1981]",
      "Ives (ER) Investment Ltd v High [1967]"
    ],
    "fun_fact": "This 1991 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-46",
    "subject": "Land Law",
    "precedent": "A signed composite document must contain the land contract's expressly agreed terms; connected paperwork cannot casually cure statutory omission.",
    "correct": "Target Holdings Ltd v Priestley [1999]",
    "options": [
      "AG Securities v Vaughan [1990]",
      "Target Holdings Ltd v Priestley [1999]",
      "Kingsnorth Finance Co Ltd v Tizard [1986]",
      "Crabb v Arun District Council [1976]"
    ],
    "fun_fact": "This 1999 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-47",
    "subject": "Land Law",
    "precedent": "A constructive trust may give effect to an oral land arrangement where reliance makes denial unconscionable despite statutory formality.",
    "correct": "Yaxley v Gotts [2000]",
    "options": [
      "Bruton v London & Quadrant Housing Trust [2000]",
      "Hunt v Luck [1902]",
      "Yaxley v Gotts [2000]",
      "Taylors Fashions Ltd v Liverpool Victoria Trustees Co Ltd [1982]"
    ],
    "fun_fact": "This 2000 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-48",
    "subject": "Land Law",
    "precedent": "A transferee who accepted land on an oral promise that the transferor could remain was prevented by constructive trust from insisting on absolute title.",
    "correct": "Bannister v Bannister [1948]",
    "options": [
      "Prudential Assurance Co Ltd v London Residuary Body [1992]",
      "Bernstein of Leigh (Baron) v Skyviews & General Ltd [1978]",
      "Walsh v Lonsdale [1882]",
      "Bannister v Bannister [1948]"
    ],
    "fun_fact": "This 1948 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-49",
    "subject": "Land Law",
    "precedent": "Equity will not permit statutory writing requirements to be used as an instrument of fraud to deny an orally agreed trust of land.",
    "correct": "Rochefoucauld v Boustead [1897]",
    "options": [
      "Rochefoucauld v Boustead [1897]",
      "Berrisford v Mexfield Housing Co-operative Ltd [2011]",
      "Powell v McFarlane [1977]",
      "Firstpost Homes Ltd v Johnson [1995]"
    ],
    "fun_fact": "This 1897 decision remains a familiar land law teaching authority."
  },
  {
    "id": "land-50",
    "subject": "Land Law",
    "precedent": "In resolving a trust-of-land dispute, the court weighs the statutory factors and is not confined to an automatic sale at a beneficiary's request.",
    "correct": "Mortgage Corporation v Shaire [2001]",
    "options": [
      "Ashburn Anstalt v Arnold [1989]",
      "Mortgage Corporation v Shaire [2001]",
      "JA Pye (Oxford) Ltd v Graham [2003]",
      "Record v Bell [1991]"
    ],
    "fun_fact": "This 2001 decision remains a familiar land law teaching authority."
  },
  {
    "id": "equity-01",
    "subject": "Equity & Trusts",
    "precedent": "A trustee who obtained a lease renewal personally had to hold it for the trust; fiduciary profit rules apply strictly even where the trust itself could not renew.",
    "correct": "Keech v Sandford [1726]",
    "options": [
      "Keech v Sandford [1726]",
      "Re Baden (No 2) [1973]",
      "Re Harvard Securities Ltd [1997]",
      "Banner Homes Group plc v Luff Developments Ltd [2000]"
    ],
    "fun_fact": "This 1726 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-02",
    "subject": "Equity & Trusts",
    "precedent": "Fiduciaries who used trust-derived information and opportunity to profit were accountable despite honesty and benefit to the trust, though skill could justify an allowance.",
    "correct": "Boardman v Phipps [1967]",
    "options": [
      "IRC v Broadway Cottages Trust [1955]",
      "Boardman v Phipps [1967]",
      "Re Barlow's Will Trusts [1979]",
      "Foskett v McKeown [2001]"
    ],
    "fun_fact": "This 1967 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-03",
    "subject": "Equity & Trusts",
    "precedent": "A bribe or secret commission received by an agent is held on constructive trust for the principal.",
    "correct": "FHR European Ventures LLP v Cedar Capital Partners LLC [2014]",
    "options": [
      "Re Gulbenkian's Settlements [1970]",
      "Saunders v Vautier [1841]",
      "FHR European Ventures LLP v Cedar Capital Partners LLC [2014]",
      "Re Diplock [1948]"
    ],
    "fun_fact": "This 2014 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-04",
    "subject": "Equity & Trusts",
    "precedent": "Directors must account for profits obtained through their fiduciary position even where the company itself could not exploit the opportunity.",
    "correct": "Regal (Hastings) Ltd v Gulliver [1942]",
    "options": [
      "Re Endacott [1960]",
      "Westdeutsche Landesbank Girozentrale v Islington LBC [1996]",
      "Ministry of Health v Simpson [1951]",
      "Regal (Hastings) Ltd v Gulliver [1942]"
    ],
    "fun_fact": "This 1942 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-05",
    "subject": "Equity & Trusts",
    "precedent": "A fiduciary must not place personal interest in conflict with duty or profit from the position without informed authorisation.",
    "correct": "Bray v Ford [1896]",
    "options": [
      "Bray v Ford [1896]",
      "Morice v Bishop of Durham [1805]",
      "Barclays Bank Ltd v Quistclose Investments Ltd [1970]",
      "Royal Brunei Airlines Sdn Bhd v Tan [1995]"
    ],
    "fun_fact": "This 1896 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-06",
    "subject": "Equity & Trusts",
    "precedent": "An express private trust requires certainty of intention, subject matter and objects.",
    "correct": "Knight v Knight [1840]",
    "options": [
      "Re Astor's Settlement Trusts [1952]",
      "Knight v Knight [1840]",
      "Twinsectra Ltd v Yardley [2002]",
      "Keech v Sandford [1726]"
    ],
    "fun_fact": "This 1840 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-07",
    "subject": "Equity & Trusts",
    "precedent": "A discretionary trust is conceptually certain if it can be said of any person whether that person is or is not within the beneficiary class.",
    "correct": "McPhail v Doulton [1971]",
    "options": [
      "Re Denley's Trust Deed [1969]",
      "Vandervell v IRC [1967]",
      "McPhail v Doulton [1971]",
      "Boardman v Phipps [1967]"
    ],
    "fun_fact": "This 1971 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-08",
    "subject": "Equity & Trusts",
    "precedent": "Judges offered different approaches to evidential and linguistic uncertainty when applying the is-or-is-not test to relatives and dependants.",
    "correct": "Re Baden (No 2) [1973]",
    "options": [
      "Re Lipinski's Will Trusts [1976]",
      "Re Vandervell's Trusts (No 2) [1974]",
      "FHR European Ventures LLP v Cedar Capital Partners LLC [2014]",
      "Re Baden (No 2) [1973]"
    ],
    "fun_fact": "This 1973 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-09",
    "subject": "Equity & Trusts",
    "precedent": "The old complete-list test required every beneficiary of a fixed trust to be identifiable, distinguishing fixed from discretionary trusts.",
    "correct": "IRC v Broadway Cottages Trust [1955]",
    "options": [
      "IRC v Broadway Cottages Trust [1955]",
      "Re Osoba [1979]",
      "Grey v IRC [1960]",
      "Regal (Hastings) Ltd v Gulliver [1942]"
    ],
    "fun_fact": "This 1955 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-10",
    "subject": "Equity & Trusts",
    "precedent": "A fiduciary power is valid if it can be determined of any given individual whether that person falls within the described class.",
    "correct": "Re Gulbenkian's Settlements [1970]",
    "options": [
      "Re Andrew's Trust [1905]",
      "Re Gulbenkian's Settlements [1970]",
      "Oughtred v IRC [1960]",
      "Bray v Ford [1896]"
    ],
    "fun_fact": "This 1970 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-11",
    "subject": "Equity & Trusts",
    "precedent": "Non-charitable purpose trusts are generally void except for narrow anomalous categories that should not be extended.",
    "correct": "Re Endacott [1960]",
    "options": [
      "Paul v Constance [1977]",
      "Milroy v Lord [1862]",
      "Re Endacott [1960]",
      "Knight v Knight [1840]"
    ],
    "fun_fact": "This 1960 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-12",
    "subject": "Equity & Trusts",
    "precedent": "A private trust ordinarily needs identifiable beneficiaries capable of enforcing the trustees' obligations.",
    "correct": "Morice v Bishop of Durham [1805]",
    "options": [
      "Re Kayford Ltd [1975]",
      "Re Rose [1952]",
      "McPhail v Doulton [1971]",
      "Morice v Bishop of Durham [1805]"
    ],
    "fun_fact": "This 1805 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-13",
    "subject": "Equity & Trusts",
    "precedent": "Abstract non-charitable purposes lacking beneficiaries and enforceable standards did not create valid trusts.",
    "correct": "Re Astor's Settlement Trusts [1952]",
    "options": [
      "Re Astor's Settlement Trusts [1952]",
      "Re London Wine Co (Shippers) Ltd [1986]",
      "Pennington v Waine [2002]",
      "Re Baden (No 2) [1973]"
    ],
    "fun_fact": "This 1952 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-14",
    "subject": "Equity & Trusts",
    "precedent": "A purpose expressed for the direct or indirect benefit of ascertainable individuals may be valid because those people can enforce it.",
    "correct": "Re Denley's Trust Deed [1969]",
    "options": [
      "Re Goldcorp Exchange Ltd [1995]",
      "Re Denley's Trust Deed [1969]",
      "T Choithram International SA v Pagarani [2001]",
      "IRC v Broadway Cottages Trust [1955]"
    ],
    "fun_fact": "This 1969 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-15",
    "subject": "Equity & Trusts",
    "precedent": "A gift to an association for a purpose benefiting its members could take effect where the members collectively could control how it was used.",
    "correct": "Re Lipinski's Will Trusts [1976]",
    "options": [
      "Hunter v Moss [1994]",
      "Strong v Bird [1874]",
      "Re Lipinski's Will Trusts [1976]",
      "Re Gulbenkian's Settlements [1970]"
    ],
    "fun_fact": "This 1976 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-16",
    "subject": "Equity & Trusts",
    "precedent": "Words describing education and maintenance were construed as the motive for an absolute gift, avoiding an invalid purpose trust.",
    "correct": "Re Osoba [1979]",
    "options": [
      "Re Harvard Securities Ltd [1997]",
      "Re Stewart [1908]",
      "Re Endacott [1960]",
      "Re Osoba [1979]"
    ],
    "fun_fact": "This 1979 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-17",
    "subject": "Equity & Trusts",
    "precedent": "A fund for children's education was exhausted in purpose, allowing the surplus to belong beneficially once that object had been fulfilled.",
    "correct": "Re Andrew's Trust [1905]",
    "options": [
      "Re Andrew's Trust [1905]",
      "Re Barlow's Will Trusts [1979]",
      "Re Ralli's Will Trusts [1964]",
      "Morice v Bishop of Durham [1805]"
    ],
    "fun_fact": "This 1905 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-18",
    "subject": "Equity & Trusts",
    "precedent": "Repeated words and conduct showing that money was shared could manifest an immediate intention to create a trust without technical language.",
    "correct": "Paul v Constance [1977]",
    "options": [
      "Saunders v Vautier [1841]",
      "Paul v Constance [1977]",
      "Pallant v Morgan [1953]",
      "Re Astor's Settlement Trusts [1952]"
    ],
    "fun_fact": "This 1977 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-19",
    "subject": "Equity & Trusts",
    "precedent": "A company created a trust by segregating customer payments to protect them from its general insolvency.",
    "correct": "Re Kayford Ltd [1975]",
    "options": [
      "Westdeutsche Landesbank Girozentrale v Islington LBC [1996]",
      "Banner Homes Group plc v Luff Developments Ltd [2000]",
      "Re Kayford Ltd [1975]",
      "Re Denley's Trust Deed [1969]"
    ],
    "fun_fact": "This 1975 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-20",
    "subject": "Equity & Trusts",
    "precedent": "No trust arose over unsegregated bottles because tangible property had not been identified for particular customers.",
    "correct": "Re London Wine Co (Shippers) Ltd [1986]",
    "options": [
      "Barclays Bank Ltd v Quistclose Investments Ltd [1970]",
      "Foskett v McKeown [2001]",
      "Re Lipinski's Will Trusts [1976]",
      "Re London Wine Co (Shippers) Ltd [1986]"
    ],
    "fun_fact": "This 1986 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-21",
    "subject": "Equity & Trusts",
    "precedent": "Customers lacked proprietary claims to unallocated bullion because the subject matter of each supposed trust was never segregated.",
    "correct": "Re Goldcorp Exchange Ltd [1995]",
    "options": [
      "Re Goldcorp Exchange Ltd [1995]",
      "Twinsectra Ltd v Yardley [2002]",
      "Re Diplock [1948]",
      "Re Osoba [1979]"
    ],
    "fun_fact": "This 1995 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-22",
    "subject": "Equity & Trusts",
    "precedent": "A trust of a stated number of identical shares was sufficiently certain despite no segregation of particular shares.",
    "correct": "Hunter v Moss [1994]",
    "options": [
      "Vandervell v IRC [1967]",
      "Hunter v Moss [1994]",
      "Ministry of Health v Simpson [1951]",
      "Re Andrew's Trust [1905]"
    ],
    "fun_fact": "This 1994 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-23",
    "subject": "Equity & Trusts",
    "precedent": "A trust of part of a holding of identical intangible securities could be certain without earmarking individual units.",
    "correct": "Re Harvard Securities Ltd [1997]",
    "options": [
      "Re Vandervell's Trusts (No 2) [1974]",
      "Royal Brunei Airlines Sdn Bhd v Tan [1995]",
      "Re Harvard Securities Ltd [1997]",
      "Paul v Constance [1977]"
    ],
    "fun_fact": "This 1997 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-24",
    "subject": "Equity & Trusts",
    "precedent": "A direction allowing friends to buy paintings was upheld as a series of individual options using a workable evidential standard.",
    "correct": "Re Barlow's Will Trusts [1979]",
    "options": [
      "Grey v IRC [1960]",
      "Keech v Sandford [1726]",
      "Re Kayford Ltd [1975]",
      "Re Barlow's Will Trusts [1979]"
    ],
    "fun_fact": "This 1979 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-25",
    "subject": "Equity & Trusts",
    "precedent": "Adult beneficiaries who are together absolutely entitled may require trustees to transfer the property and terminate the trust early.",
    "correct": "Saunders v Vautier [1841]",
    "options": [
      "Saunders v Vautier [1841]",
      "Oughtred v IRC [1960]",
      "Boardman v Phipps [1967]",
      "Re London Wine Co (Shippers) Ltd [1986]"
    ],
    "fun_fact": "This 1841 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-26",
    "subject": "Equity & Trusts",
    "precedent": "A resulting trust generally requires the recipient's conscience to be affected; mere receipt under a void transaction does not automatically create one.",
    "correct": "Westdeutsche Landesbank Girozentrale v Islington LBC [1996]",
    "options": [
      "Milroy v Lord [1862]",
      "Westdeutsche Landesbank Girozentrale v Islington LBC [1996]",
      "FHR European Ventures LLP v Cedar Capital Partners LLC [2014]",
      "Re Goldcorp Exchange Ltd [1995]"
    ],
    "fun_fact": "This 1996 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-27",
    "subject": "Equity & Trusts",
    "precedent": "Money advanced solely for paying a dividend was held for that purpose, with a resulting beneficial interest when the purpose failed.",
    "correct": "Barclays Bank Ltd v Quistclose Investments Ltd [1970]",
    "options": [
      "Re Rose [1952]",
      "Regal (Hastings) Ltd v Gulliver [1942]",
      "Barclays Bank Ltd v Quistclose Investments Ltd [1970]",
      "Hunter v Moss [1994]"
    ],
    "fun_fact": "This 1970 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-28",
    "subject": "Equity & Trusts",
    "precedent": "Restricted loan money was held on a Quistclose trust, and accessory liability required the state of mind then described by the court.",
    "correct": "Twinsectra Ltd v Yardley [2002]",
    "options": [
      "Pennington v Waine [2002]",
      "Bray v Ford [1896]",
      "Re Harvard Securities Ltd [1997]",
      "Twinsectra Ltd v Yardley [2002]"
    ],
    "fun_fact": "This 2002 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-29",
    "subject": "Equity & Trusts",
    "precedent": "An oral direction transferring full legal and beneficial title in shares did not require signed disposition formalities, but an unexhausted option generated resulting-trust issues.",
    "correct": "Vandervell v IRC [1967]",
    "options": [
      "Vandervell v IRC [1967]",
      "T Choithram International SA v Pagarani [2001]",
      "Knight v Knight [1840]",
      "Re Barlow's Will Trusts [1979]"
    ],
    "fun_fact": "This 1967 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-30",
    "subject": "Equity & Trusts",
    "precedent": "Once an option was exercised using trust money and beneficial arrangements were established, no automatic resulting trust remained for the settlor.",
    "correct": "Re Vandervell's Trusts (No 2) [1974]",
    "options": [
      "Strong v Bird [1874]",
      "Re Vandervell's Trusts (No 2) [1974]",
      "McPhail v Doulton [1971]",
      "Saunders v Vautier [1841]"
    ],
    "fun_fact": "This 1974 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-31",
    "subject": "Equity & Trusts",
    "precedent": "An oral direction by a beneficiary to trustees to hold an existing equitable interest for others was a disposition requiring signed writing.",
    "correct": "Grey v IRC [1960]",
    "options": [
      "Re Stewart [1908]",
      "Re Baden (No 2) [1973]",
      "Grey v IRC [1960]",
      "Westdeutsche Landesbank Girozentrale v Islington LBC [1996]"
    ],
    "fun_fact": "This 1960 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-32",
    "subject": "Equity & Trusts",
    "precedent": "A specifically enforceable oral agreement may create a constructive trust before formal transfer, though tax consequences can still engage statutory wording.",
    "correct": "Oughtred v IRC [1960]",
    "options": [
      "Re Ralli's Will Trusts [1964]",
      "IRC v Broadway Cottages Trust [1955]",
      "Barclays Bank Ltd v Quistclose Investments Ltd [1970]",
      "Oughtred v IRC [1960]"
    ],
    "fun_fact": "This 1960 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-33",
    "subject": "Equity & Trusts",
    "precedent": "Equity will not perfect an imperfect gift or reinterpret a failed transfer as a declaration of trust.",
    "correct": "Milroy v Lord [1862]",
    "options": [
      "Milroy v Lord [1862]",
      "Pallant v Morgan [1953]",
      "Re Gulbenkian's Settlements [1970]",
      "Twinsectra Ltd v Yardley [2002]"
    ],
    "fun_fact": "This 1862 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-34",
    "subject": "Equity & Trusts",
    "precedent": "A gift is effective in equity when the donor has done everything required of that donor to transfer the property, despite later registration.",
    "correct": "Re Rose [1952]",
    "options": [
      "Banner Homes Group plc v Luff Developments Ltd [2000]",
      "Re Rose [1952]",
      "Re Endacott [1960]",
      "Vandervell v IRC [1967]"
    ],
    "fun_fact": "This 1952 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-35",
    "subject": "Equity & Trusts",
    "precedent": "An imperfect share transfer was treated as effective where it would have been unconscionable for the donor to withdraw in the particular circumstances.",
    "correct": "Pennington v Waine [2002]",
    "options": [
      "Foskett v McKeown [2001]",
      "Morice v Bishop of Durham [1805]",
      "Pennington v Waine [2002]",
      "Re Vandervell's Trusts (No 2) [1974]"
    ],
    "fun_fact": "This 2002 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-36",
    "subject": "Equity & Trusts",
    "precedent": "A donor who declared himself one of several charitable trustees could not retract the gift merely because formal transfer to all trustees was incomplete.",
    "correct": "T Choithram International SA v Pagarani [2001]",
    "options": [
      "Re Diplock [1948]",
      "Re Astor's Settlement Trusts [1952]",
      "Grey v IRC [1960]",
      "T Choithram International SA v Pagarani [2001]"
    ],
    "fun_fact": "This 2001 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-37",
    "subject": "Equity & Trusts",
    "precedent": "An intended immediate gift may be perfected when the intended recipient later becomes the donor's executor, if the intention continued until death.",
    "correct": "Strong v Bird [1874]",
    "options": [
      "Strong v Bird [1874]",
      "Ministry of Health v Simpson [1951]",
      "Re Denley's Trust Deed [1969]",
      "Oughtred v IRC [1960]"
    ],
    "fun_fact": "This 1874 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-38",
    "subject": "Equity & Trusts",
    "precedent": "The Strong v Bird principle can apply where the recipient obtains letters of administration rather than being appointed executor.",
    "correct": "Re Stewart [1908]",
    "options": [
      "Royal Brunei Airlines Sdn Bhd v Tan [1995]",
      "Re Stewart [1908]",
      "Re Lipinski's Will Trusts [1976]",
      "Milroy v Lord [1862]"
    ],
    "fun_fact": "This 1908 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-39",
    "subject": "Equity & Trusts",
    "precedent": "Property that reaches trustees by an independent route may be held on the declared trust even though the settlor did not complete the intended transfer.",
    "correct": "Re Ralli's Will Trusts [1964]",
    "options": [
      "Keech v Sandford [1726]",
      "Re Osoba [1979]",
      "Re Ralli's Will Trusts [1964]",
      "Re Rose [1952]"
    ],
    "fun_fact": "This 1964 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-40",
    "subject": "Equity & Trusts",
    "precedent": "Where one bidder withdrew on a shared understanding about acquiring land, equity imposed a constructive trust when the other bidder obtained it.",
    "correct": "Pallant v Morgan [1953]",
    "options": [
      "Boardman v Phipps [1967]",
      "Re Andrew's Trust [1905]",
      "Pennington v Waine [2002]",
      "Pallant v Morgan [1953]"
    ],
    "fun_fact": "This 1953 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-41",
    "subject": "Equity & Trusts",
    "precedent": "A common-intention constructive trust may arise where one party acquires property after inducing another not to bid on the understanding of shared benefit.",
    "correct": "Banner Homes Group plc v Luff Developments Ltd [2000]",
    "options": [
      "Banner Homes Group plc v Luff Developments Ltd [2000]",
      "FHR European Ventures LLP v Cedar Capital Partners LLC [2014]",
      "Paul v Constance [1977]",
      "T Choithram International SA v Pagarani [2001]"
    ],
    "fun_fact": "This 2000 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-42",
    "subject": "Equity & Trusts",
    "precedent": "Beneficiaries may trace misapplied trust money into substitute assets and claim a proportionate beneficial ownership rather than merely personal compensation.",
    "correct": "Foskett v McKeown [2001]",
    "options": [
      "Regal (Hastings) Ltd v Gulliver [1942]",
      "Foskett v McKeown [2001]",
      "Re Kayford Ltd [1975]",
      "Strong v Bird [1874]"
    ],
    "fun_fact": "This 2001 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-43",
    "subject": "Equity & Trusts",
    "precedent": "Personal and proprietary recovery of wrongly distributed estate assets is subject to equitable defences and tracing limits.",
    "correct": "Re Diplock [1948]",
    "options": [
      "Bray v Ford [1896]",
      "Re London Wine Co (Shippers) Ltd [1986]",
      "Re Diplock [1948]",
      "Re Stewart [1908]"
    ],
    "fun_fact": "This 1948 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-44",
    "subject": "Equity & Trusts",
    "precedent": "Recipients of misapplied estate funds could face strict restitutionary claims even though they received innocently.",
    "correct": "Ministry of Health v Simpson [1951]",
    "options": [
      "Knight v Knight [1840]",
      "Re Goldcorp Exchange Ltd [1995]",
      "Re Ralli's Will Trusts [1964]",
      "Ministry of Health v Simpson [1951]"
    ],
    "fun_fact": "This 1951 decision remains a familiar equity teaching authority."
  },
  {
    "id": "equity-45",
    "subject": "Equity & Trusts",
    "precedent": "Dishonest assistance turns principally on the accessory's dishonest conduct; the trustee need not have acted dishonestly.",
    "correct": "Royal Brunei Airlines Sdn Bhd v Tan [1995]",
    "options": [
      "Royal Brunei Airlines Sdn Bhd v Tan [1995]",
      "McPhail v Doulton [1971]",
      "Hunter v Moss [1994]",
      "Pallant v Morgan [1953]"
    ],
    "fun_fact": "This 1995 decision remains a familiar equity teaching authority."
  },
  {
    "id": "public-01",
    "subject": "Public Law",
    "precedent": "Executive officials need legal authority for interference with private rights; the state cannot justify a search merely by pointing to public convenience.",
    "correct": "Entick v Carrington [1765]",
    "options": [
      "Entick v Carrington [1765]",
      "Ridge v Baldwin [1964]",
      "R (Begum) v Governors of Denbigh High School [2006]",
      "R v Secretary of State for Foreign Affairs, ex p World Development Movement Ltd [1995]"
    ],
    "fun_fact": "This 1765 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-02",
    "subject": "Public Law",
    "precedent": "A discretionary decision is unlawful if it lies beyond the range reasonably open to a lawful authority, alongside ordinary review for legal misdirection and irrelevant factors.",
    "correct": "Associated Provincial Picture Houses Ltd v Wednesbury Corp [1948]",
    "options": [
      "Padfield v Minister of Agriculture, Fisheries and Food [1968]",
      "Associated Provincial Picture Houses Ltd v Wednesbury Corp [1948]",
      "R (UNISON) v Lord Chancellor [2017]",
      "R v North and East Devon Health Authority, ex p Coughlan [2001]"
    ],
    "fun_fact": "This 1948 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-03",
    "subject": "Public Law",
    "precedent": "Judicial review commonly addresses illegality, procedural unfairness and irrationality, while even prerogative powers may be reviewable depending on subject matter.",
    "correct": "Council of Civil Service Unions v Minister for the Civil Service [1985]",
    "options": [
      "R v Secretary of State for the Home Department, ex p Simms [2000]",
      "R v Secretary of State for the Home Department, ex p Leech [1994]",
      "Council of Civil Service Unions v Minister for the Civil Service [1985]",
      "R v Secretary of State for the Home Department, ex p Doody [1994]"
    ],
    "fun_fact": "This 1985 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-04",
    "subject": "Public Law",
    "precedent": "Ministers could not use prerogative power to trigger EU withdrawal where doing so would alter domestic statutory rights without Parliament's authority.",
    "correct": "R (Miller) v Secretary of State for Exiting the European Union [2017]",
    "options": [
      "R v Secretary of State for Transport, ex p Factortame Ltd (No 2) [1991]",
      "R v Lord Chancellor, ex p Witham [1998]",
      "R (Anufrijeva) v Secretary of State for the Home Department [2003]",
      "R (Miller) v Secretary of State for Exiting the European Union [2017]"
    ],
    "fun_fact": "This 2017 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-05",
    "subject": "Public Law",
    "precedent": "Prorogation was unlawful because it frustrated Parliament's constitutional functions without reasonable justification.",
    "correct": "R (Miller) v Prime Minister; Cherry v Advocate General for Scotland [2019]",
    "options": [
      "R (Miller) v Prime Minister; Cherry v Advocate General for Scotland [2019]",
      "Pepper v Hart [1993]",
      "Jackson v Attorney General [2005]",
      "R (A) v Secretary of State for the Home Department [2004]"
    ],
    "fun_fact": "This 2019 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-06",
    "subject": "Public Law",
    "precedent": "A material error of law can make a purported determination legally invalid despite a statutory clause seeking to protect determinations from challenge.",
    "correct": "Anisminic Ltd v Foreign Compensation Commission [1969]",
    "options": [
      "Thoburn v Sunderland City Council [2002]",
      "Anisminic Ltd v Foreign Compensation Commission [1969]",
      "Pickin v British Railways Board [1974]",
      "Entick v Carrington [1765]"
    ],
    "fun_fact": "This 1969 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-07",
    "subject": "Public Law",
    "precedent": "Clear language is needed before Parliament will be taken to exclude supervisory review for legal error, and even strong ouster wording may not protect a nullity.",
    "correct": "R (Privacy International) v Investigatory Powers Tribunal [2019]",
    "options": [
      "Attorney General v De Keyser's Royal Hotel Ltd [1920]",
      "Madzimbamuto v Lardner-Burke [1969]",
      "R (Privacy International) v Investigatory Powers Tribunal [2019]",
      "Associated Provincial Picture Houses Ltd v Wednesbury Corp [1948]"
    ],
    "fun_fact": "This 2019 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-08",
    "subject": "Public Law",
    "precedent": "A public decision seriously affecting an office-holder was voidable where basic procedural fairness, including an opportunity to answer allegations, was denied.",
    "correct": "Ridge v Baldwin [1964]",
    "options": [
      "R v Secretary of State for the Home Department, ex p Fire Brigades Union [1995]",
      "Manuel v Attorney General [1983]",
      "Council of Civil Service Unions v Minister for the Civil Service [1985]",
      "Ridge v Baldwin [1964]"
    ],
    "fun_fact": "This 1964 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-09",
    "subject": "Public Law",
    "precedent": "A statutory discretion must be used to advance the policy and objects of the Act rather than to frustrate them.",
    "correct": "Padfield v Minister of Agriculture, Fisheries and Food [1968]",
    "options": [
      "Padfield v Minister of Agriculture, Fisheries and Food [1968]",
      "R (Bancoult) v Secretary of State for Foreign and Commonwealth Affairs (No 2) [2008]",
      "AXA General Insurance Ltd v Lord Advocate [2011]",
      "R (Miller) v Secretary of State for Exiting the European Union [2017]"
    ],
    "fun_fact": "This 1968 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-10",
    "subject": "Public Law",
    "precedent": "Fundamental rights are not overridden by general or ambiguous statutory words; Parliament must confront such interference expressly.",
    "correct": "R v Secretary of State for the Home Department, ex p Simms [2000]",
    "options": [
      "Laker Airways Ltd v Department of Trade [1977]",
      "R v Secretary of State for the Home Department, ex p Simms [2000]",
      "R (HS2 Action Alliance Ltd) v Secretary of State for Transport [2014]",
      "R (Miller) v Prime Minister; Cherry v Advocate General for Scotland [2019]"
    ],
    "fun_fact": "This 2000 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-11",
    "subject": "Public Law",
    "precedent": "UK courts could disapply conflicting national legislation within the field then governed by directly effective EU law.",
    "correct": "R v Secretary of State for Transport, ex p Factortame Ltd (No 2) [1991]",
    "options": [
      "R v Ministry of Defence, ex p Smith [1996]",
      "R (Evans) v Attorney General [2015]",
      "R v Secretary of State for Transport, ex p Factortame Ltd (No 2) [1991]",
      "Anisminic Ltd v Foreign Compensation Commission [1969]"
    ],
    "fun_fact": "This 1991 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-12",
    "subject": "Public Law",
    "precedent": "Clear ministerial statements may assist interpretation where legislation is ambiguous or obscure or produces absurdity, subject to defined safeguards.",
    "correct": "Pepper v Hart [1993]",
    "options": [
      "R (Daly) v Secretary of State for the Home Department [2001]",
      "R (Cart) v Upper Tribunal [2011]",
      "R (Privacy International) v Investigatory Powers Tribunal [2019]",
      "Pepper v Hart [1993]"
    ],
    "fun_fact": "This 1993 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-13",
    "subject": "Public Law",
    "precedent": "Constitutional statutes are not repealed by mere implication and require express words or an equally clear statutory intention.",
    "correct": "Thoburn v Sunderland City Council [2002]",
    "options": [
      "Thoburn v Sunderland City Council [2002]",
      "Huang v Secretary of State for the Home Department [2007]",
      "O'Reilly v Mackman [1983]",
      "Ridge v Baldwin [1964]"
    ],
    "fun_fact": "This 2002 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-14",
    "subject": "Public Law",
    "precedent": "Where statute covers a prerogative field, ministers must act under the statute and accept its conditions rather than rely on a parallel prerogative.",
    "correct": "Attorney General v De Keyser's Royal Hotel Ltd [1920]",
    "options": [
      "R (Begum) v Governors of Denbigh High School [2006]",
      "Attorney General v De Keyser's Royal Hotel Ltd [1920]",
      "R v Panel on Take-overs and Mergers, ex p Datafin plc [1987]",
      "Padfield v Minister of Agriculture, Fisheries and Food [1968]"
    ],
    "fun_fact": "This 1920 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-15",
    "subject": "Public Law",
    "precedent": "Ministers could not use prerogative arrangements to frustrate a statutory scheme whose commencement Parliament had entrusted to executive decision.",
    "correct": "R v Secretary of State for the Home Department, ex p Fire Brigades Union [1995]",
    "options": [
      "R (UNISON) v Lord Chancellor [2017]",
      "R v Disciplinary Committee of the Jockey Club, ex p Aga Khan [1993]",
      "R v Secretary of State for the Home Department, ex p Fire Brigades Union [1995]",
      "R v Secretary of State for the Home Department, ex p Simms [2000]"
    ],
    "fun_fact": "This 1995 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-16",
    "subject": "Public Law",
    "precedent": "Colonial prerogative legislation was reviewable, though the majority upheld the exclusion measure under the standards applied.",
    "correct": "R (Bancoult) v Secretary of State for Foreign and Commonwealth Affairs (No 2) [2008]",
    "options": [
      "R v Secretary of State for the Home Department, ex p Leech [1994]",
      "R v Secretary of State for Foreign Affairs, ex p World Development Movement Ltd [1995]",
      "R v Secretary of State for Transport, ex p Factortame Ltd (No 2) [1991]",
      "R (Bancoult) v Secretary of State for Foreign and Commonwealth Affairs (No 2) [2008]"
    ],
    "fun_fact": "This 2008 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-17",
    "subject": "Public Law",
    "precedent": "The prerogative could not lawfully be used to defeat rights and policy established by an existing statutory licensing scheme.",
    "correct": "Laker Airways Ltd v Department of Trade [1977]",
    "options": [
      "Laker Airways Ltd v Department of Trade [1977]",
      "R v Lord Chancellor, ex p Witham [1998]",
      "R v North and East Devon Health Authority, ex p Coughlan [2001]",
      "Pepper v Hart [1993]"
    ],
    "fun_fact": "This 1977 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-18",
    "subject": "Public Law",
    "precedent": "The court applied heightened scrutiny to a policy affecting intimate private life, while stopping short of substituting its own merits judgment.",
    "correct": "R v Ministry of Defence, ex p Smith [1996]",
    "options": [
      "Jackson v Attorney General [2005]",
      "R v Ministry of Defence, ex p Smith [1996]",
      "R v Secretary of State for the Home Department, ex p Doody [1994]",
      "Thoburn v Sunderland City Council [2002]"
    ],
    "fun_fact": "This 1996 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-19",
    "subject": "Public Law",
    "precedent": "A prison search policy was disproportionate because routine exclusion of prisoners from examination of legally privileged correspondence impaired rights more than necessary.",
    "correct": "R (Daly) v Secretary of State for the Home Department [2001]",
    "options": [
      "Pickin v British Railways Board [1974]",
      "R (Anufrijeva) v Secretary of State for the Home Department [2003]",
      "R (Daly) v Secretary of State for the Home Department [2001]",
      "Attorney General v De Keyser's Royal Hotel Ltd [1920]"
    ],
    "fun_fact": "This 2001 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-20",
    "subject": "Public Law",
    "precedent": "Proportionality under human-rights law requires the court to decide for itself whether a fair balance was struck, not merely review for irrationality.",
    "correct": "Huang v Secretary of State for the Home Department [2007]",
    "options": [
      "Madzimbamuto v Lardner-Burke [1969]",
      "R (A) v Secretary of State for the Home Department [2004]",
      "R v Secretary of State for the Home Department, ex p Fire Brigades Union [1995]",
      "Huang v Secretary of State for the Home Department [2007]"
    ],
    "fun_fact": "This 2007 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-21",
    "subject": "Public Law",
    "precedent": "The focus under qualified Convention rights is whether the outcome unjustifiably interfered with the right, not whether the decision-maker followed a prescribed checklist.",
    "correct": "R (Begum) v Governors of Denbigh High School [2006]",
    "options": [
      "R (Begum) v Governors of Denbigh High School [2006]",
      "Manuel v Attorney General [1983]",
      "Entick v Carrington [1765]",
      "R (Bancoult) v Secretary of State for Foreign and Commonwealth Affairs (No 2) [2008]"
    ],
    "fun_fact": "This 2006 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-22",
    "subject": "Public Law",
    "precedent": "Tribunal fees were unlawful because they effectively prevented access to justice, a constitutional right inherent in the rule of law.",
    "correct": "R (UNISON) v Lord Chancellor [2017]",
    "options": [
      "AXA General Insurance Ltd v Lord Advocate [2011]",
      "R (UNISON) v Lord Chancellor [2017]",
      "Associated Provincial Picture Houses Ltd v Wednesbury Corp [1948]",
      "Laker Airways Ltd v Department of Trade [1977]"
    ],
    "fun_fact": "This 2017 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-23",
    "subject": "Public Law",
    "precedent": "A general statutory power could not authorise routine interference with prisoners' confidential legal correspondence.",
    "correct": "R v Secretary of State for the Home Department, ex p Leech [1994]",
    "options": [
      "R (HS2 Action Alliance Ltd) v Secretary of State for Transport [2014]",
      "Council of Civil Service Unions v Minister for the Civil Service [1985]",
      "R v Secretary of State for the Home Department, ex p Leech [1994]",
      "R v Ministry of Defence, ex p Smith [1996]"
    ],
    "fun_fact": "This 1994 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-24",
    "subject": "Public Law",
    "precedent": "Subordinate legislation setting unaffordable court fees was invalid because it denied effective access to the courts without clear parliamentary authority.",
    "correct": "R v Lord Chancellor, ex p Witham [1998]",
    "options": [
      "R (Evans) v Attorney General [2015]",
      "R (Miller) v Secretary of State for Exiting the European Union [2017]",
      "R (Daly) v Secretary of State for the Home Department [2001]",
      "R v Lord Chancellor, ex p Witham [1998]"
    ],
    "fun_fact": "This 1998 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-25",
    "subject": "Public Law",
    "precedent": "The Hunting Act was validly enacted under the Parliament Acts, while several judges discussed deeper constitutional limits and the rule of law.",
    "correct": "Jackson v Attorney General [2005]",
    "options": [
      "Jackson v Attorney General [2005]",
      "R (Cart) v Upper Tribunal [2011]",
      "R (Miller) v Prime Minister; Cherry v Advocate General for Scotland [2019]",
      "Huang v Secretary of State for the Home Department [2007]"
    ],
    "fun_fact": "This 2005 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-26",
    "subject": "Public Law",
    "precedent": "Courts will not investigate alleged procedural irregularity inside Parliament to challenge the validity of an enrolled Act.",
    "correct": "Pickin v British Railways Board [1974]",
    "options": [
      "O'Reilly v Mackman [1983]",
      "Pickin v British Railways Board [1974]",
      "Anisminic Ltd v Foreign Compensation Commission [1969]",
      "R (Begum) v Governors of Denbigh High School [2006]"
    ],
    "fun_fact": "This 1974 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-27",
    "subject": "Public Law",
    "precedent": "Parliament retained legal power to legislate for Southern Rhodesia despite political understandings, illustrating orthodox legislative sovereignty.",
    "correct": "Madzimbamuto v Lardner-Burke [1969]",
    "options": [
      "R v Panel on Take-overs and Mergers, ex p Datafin plc [1987]",
      "R (Privacy International) v Investigatory Powers Tribunal [2019]",
      "Madzimbamuto v Lardner-Burke [1969]",
      "R (UNISON) v Lord Chancellor [2017]"
    ],
    "fun_fact": "This 1969 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-28",
    "subject": "Public Law",
    "precedent": "The courts could not question the validity of a UK Act restructuring Canada's constitutional arrangements once duly enacted.",
    "correct": "Manuel v Attorney General [1983]",
    "options": [
      "R v Disciplinary Committee of the Jockey Club, ex p Aga Khan [1993]",
      "Ridge v Baldwin [1964]",
      "R v Secretary of State for the Home Department, ex p Leech [1994]",
      "Manuel v Attorney General [1983]"
    ],
    "fun_fact": "This 1983 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-29",
    "subject": "Public Law",
    "precedent": "Acts of the Scottish Parliament are reviewable within statutory competence and potentially for exceptional rule-of-law defects, but not by ordinary Wednesbury review as if they were executive acts.",
    "correct": "AXA General Insurance Ltd v Lord Advocate [2011]",
    "options": [
      "AXA General Insurance Ltd v Lord Advocate [2011]",
      "R v Secretary of State for Foreign Affairs, ex p World Development Movement Ltd [1995]",
      "Padfield v Minister of Agriculture, Fisheries and Food [1968]",
      "R v Lord Chancellor, ex p Witham [1998]"
    ],
    "fun_fact": "This 2011 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-30",
    "subject": "Public Law",
    "precedent": "Constitutional instruments may need reconciliation without assuming one automatically overrides another; fundamental constitutional principles informed the reading of EU obligations.",
    "correct": "R (HS2 Action Alliance Ltd) v Secretary of State for Transport [2014]",
    "options": [
      "R v North and East Devon Health Authority, ex p Coughlan [2001]",
      "R (HS2 Action Alliance Ltd) v Secretary of State for Transport [2014]",
      "R v Secretary of State for the Home Department, ex p Simms [2000]",
      "Jackson v Attorney General [2005]"
    ],
    "fun_fact": "This 2014 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-31",
    "subject": "Public Law",
    "precedent": "An executive certificate could not override a judicial disclosure decision without the clear authority and justification demanded by rule-of-law principles.",
    "correct": "R (Evans) v Attorney General [2015]",
    "options": [
      "R v Secretary of State for the Home Department, ex p Doody [1994]",
      "R v Secretary of State for Transport, ex p Factortame Ltd (No 2) [1991]",
      "R (Evans) v Attorney General [2015]",
      "Pickin v British Railways Board [1974]"
    ],
    "fun_fact": "This 2015 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-32",
    "subject": "Public Law",
    "precedent": "Limited judicial review of the Upper Tribunal remained available for important errors, though Parliament later restricted this route.",
    "correct": "R (Cart) v Upper Tribunal [2011]",
    "options": [
      "R (Anufrijeva) v Secretary of State for the Home Department [2003]",
      "Pepper v Hart [1993]",
      "Madzimbamuto v Lardner-Burke [1969]",
      "R (Cart) v Upper Tribunal [2011]"
    ],
    "fun_fact": "This 2011 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-33",
    "subject": "Public Law",
    "precedent": "Public-law challenges should normally use judicial review procedure rather than ordinary action where bypassing safeguards would be an abuse.",
    "correct": "O'Reilly v Mackman [1983]",
    "options": [
      "O'Reilly v Mackman [1983]",
      "R (A) v Secretary of State for the Home Department [2004]",
      "Thoburn v Sunderland City Council [2002]",
      "Manuel v Attorney General [1983]"
    ],
    "fun_fact": "This 1983 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-34",
    "subject": "Public Law",
    "precedent": "A body exercising public regulatory power may be judicially reviewable despite having no statutory source.",
    "correct": "R v Panel on Take-overs and Mergers, ex p Datafin plc [1987]",
    "options": [
      "Entick v Carrington [1765]",
      "R v Panel on Take-overs and Mergers, ex p Datafin plc [1987]",
      "Attorney General v De Keyser's Royal Hotel Ltd [1920]",
      "AXA General Insurance Ltd v Lord Advocate [2011]"
    ],
    "fun_fact": "This 1987 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-35",
    "subject": "Public Law",
    "precedent": "A powerful private body's decisions were not reviewable where authority remained contractual rather than governmental in source and character.",
    "correct": "R v Disciplinary Committee of the Jockey Club, ex p Aga Khan [1993]",
    "options": [
      "Associated Provincial Picture Houses Ltd v Wednesbury Corp [1948]",
      "R v Secretary of State for the Home Department, ex p Fire Brigades Union [1995]",
      "R v Disciplinary Committee of the Jockey Club, ex p Aga Khan [1993]",
      "R (HS2 Action Alliance Ltd) v Secretary of State for Transport [2014]"
    ],
    "fun_fact": "This 1993 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-36",
    "subject": "Public Law",
    "precedent": "A campaigning group had standing to challenge a major aid decision given the issue's importance, arguable illegality and absence of a better claimant.",
    "correct": "R v Secretary of State for Foreign Affairs, ex p World Development Movement Ltd [1995]",
    "options": [
      "Council of Civil Service Unions v Minister for the Civil Service [1985]",
      "R (Bancoult) v Secretary of State for Foreign and Commonwealth Affairs (No 2) [2008]",
      "R (Evans) v Attorney General [2015]",
      "R v Secretary of State for Foreign Affairs, ex p World Development Movement Ltd [1995]"
    ],
    "fun_fact": "This 1995 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-37",
    "subject": "Public Law",
    "precedent": "A clear promise inducing a substantive legitimate expectation may be enforced where departure would be so unfair as to amount to abuse of power.",
    "correct": "R v North and East Devon Health Authority, ex p Coughlan [2001]",
    "options": [
      "R v North and East Devon Health Authority, ex p Coughlan [2001]",
      "R (Miller) v Secretary of State for Exiting the European Union [2017]",
      "Laker Airways Ltd v Department of Trade [1977]",
      "R (Cart) v Upper Tribunal [2011]"
    ],
    "fun_fact": "This 2001 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-38",
    "subject": "Public Law",
    "precedent": "Fairness may require reasons where a decision has grave effects and the affected person cannot otherwise make meaningful representations.",
    "correct": "R v Secretary of State for the Home Department, ex p Doody [1994]",
    "options": [
      "R (Miller) v Prime Minister; Cherry v Advocate General for Scotland [2019]",
      "R v Secretary of State for the Home Department, ex p Doody [1994]",
      "R v Ministry of Defence, ex p Smith [1996]",
      "O'Reilly v Mackman [1983]"
    ],
    "fun_fact": "This 1994 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-39",
    "subject": "Public Law",
    "precedent": "An adverse administrative decision generally has no legal effect until communicated to the person affected.",
    "correct": "R (Anufrijeva) v Secretary of State for the Home Department [2003]",
    "options": [
      "Anisminic Ltd v Foreign Compensation Commission [1969]",
      "R (Daly) v Secretary of State for the Home Department [2001]",
      "R (Anufrijeva) v Secretary of State for the Home Department [2003]",
      "R v Panel on Take-overs and Mergers, ex p Datafin plc [1987]"
    ],
    "fun_fact": "This 2003 decision remains a familiar public law teaching authority."
  },
  {
    "id": "public-40",
    "subject": "Public Law",
    "precedent": "Indefinite detention of foreign terror suspects was disproportionate and discriminatory, leading to a declaration of incompatibility.",
    "correct": "R (A) v Secretary of State for the Home Department [2004]",
    "options": [
      "R (Privacy International) v Investigatory Powers Tribunal [2019]",
      "Huang v Secretary of State for the Home Department [2007]",
      "R v Disciplinary Committee of the Jockey Club, ex p Aga Khan [1993]",
      "R (A) v Secretary of State for the Home Department [2004]"
    ],
    "fun_fact": "This 2004 decision remains a familiar public law teaching authority."
  }
];
