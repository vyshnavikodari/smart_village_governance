const express = require('express');
const router = express.Router();
const User = require('../models/User');

const Grievance = require('../models/Grievance');
const Scheme = require('../models/Scheme');
const Notice = require('../models/Notice');
const Fund = require('../models/Fund');

const multer = require('multer');
const path = require('path');

// Configure storage for resolution images
const storage = multer.diskStorage({
    destination: './uploads/resolutions/',
    filename: (req, file, cb) => {
        cb(null, `resolved-${Date.now()}${path.extname(file.originalname)}`);
    }
});
const upload = multer({ storage });


// 1. Add a new fund/project 
router.post('/add-fund', async (req, res) => { 
    try { const newFund = new Fund(req.body); 
        await newFund.save(); res.json({ message: "Fund project added successfully" }); 
    } catch (err) { 
        res.status(500).json({ error: err.message }); 
    } 
});

// 2. Update spending or status 
router.put('/update-fund/:id', async (req, res) => { 
   try { 
    const updatedFund = await Fund.findByIdAndUpdate(req.params.id, req.body, { new: true });
     res.json(updatedFund); 
    } catch (err) { 
        res.status(500).json({ error: err.message }); 
    } 
}); 

// 3. Get all funds (For the public dashboard) 
router.get('/all-funds', async (req, res) => { 
    try { 
        const funds = await Fund.find(); 
        res.json(funds);
    } 
    catch (err) { 
        res.status(500).json({ error: "Failed to fetch funds" }); 
    } 
});

// POST: Add a new notice (Admin only)
router.post('/add-notice', async (req, res) => {
    try {
        const notice = new Notice(req.body);
        await notice.save();
        res.status(201).json({ message: "Notice Published!" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// GET: Fetch all notices for residents
router.get('/public-notices', async (req, res) => {
    try {
        const notices = await Notice.find().sort({ createdAt: -1 });
        res.json(notices);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 1. Route for Admin to ADD a new government scheme
router.post('/add-scheme', async (req, res) => {
    try {
        const { name, maxIncome, minLand, benefit } = req.body;
        const newScheme = new Scheme({ name, maxIncome, minLand, benefit });
        await newScheme.save();
        res.json({ message: "Success" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// backend/routes/adminRoutes.js

router.get('/check-eligibility/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ error: "User not found" });

        const schemes = [];
        const income = Number(user.income);
        const land = Number(user.property?.areaSqFt || 0);

        // 1. Rythu Bandhu
        if (income < 800000 && land > 0) {
            schemes.push({
                name: "Rythu Bandhu",
                benefit: "₹10,000 per acre/year investment support.",
                reason: "Eligible due to land ownership."
            });
        }

        // 2. Kalyana Lakshmi
        if (income < 200000) {
            schemes.push({
                name: "Kalyana Lakshmi",
                benefit: "₹1,00,116 financial aid for marriage.",
                reason: "Income is below ₹2 Lakhs."
            });
        }

        // 3. Arogyasri Health
        if (income < 500000) {
            schemes.push({
                name: "Arogyasri Health",
                benefit: "Free medical treatment up to ₹10 Lakhs.",
                reason: "Income is below ₹5 Lakhs."
            });
        }
        // 4. TS-Post Matric Scholarship (For Students)
        if (income < 250000) {
            schemes.push({
                name: "TS-Post Matric Scholarship",
                benefit: "Full Tuition Fee Reimbursement and maintenance charges.",
                reason: "Income is below ₹2.5 Lakhs (SC/ST/BC criteria)."
            });
        }

        // 5. Gruha Jyothi Scheme (Free Electricity)
        if (income < 150000) {
            schemes.push({
                name: "Gruha Jyothi Scheme",
                benefit: "Free electricity up to 200 units per month.",
                reason: "Eligible for low-income domestic consumption support."
            });
        }

        // 6. Mahalakshmi Scheme (Women's Travel)
        // Note: For demo, you can assume all residents qualify or add a 'gender' check
        schemes.push({
            name: "Mahalakshmi Scheme",
            benefit: "Free travel in Palle Velugu and Express buses for women.",
            reason: "Universal state-wide transport benefit."
        });

        // 7. Amma Vodi / Vidya Deevena (Schooling Support)
        if (income < 120000) {
            schemes.push({
                name: "Amma Vodi Support",
                benefit: "₹15,000 annual deposit for school-going children.",
                reason: "Eligible for primary education financial support."
            });
        }

        // 8. Telangana Dalit Bandhu (Targeted Grant)
        if (income < 1000000) {
            schemes.push({
                name: "Dalit Bandhu",
                benefit: "One-time grant of ₹10 Lakhs for self-employment.",
                reason: "Potential eligibility for social entrepreneurship grant."
            });
        }
        // 9. Aasara Pensions (Old Age/Widow Support)
        if (income < 150000) {
            schemes.push({
                name: "Aasara Pension",
                benefit: "Monthly pension of ₹2,016 for seniors/widows.",
                reason: "Eligible for social security based on low-income criteria."
            });
        }

        // 10. Netanna Bima (Handloom Workers)
        if (income < 200000) {
            schemes.push({
                name: "Netanna Bima",
                benefit: "₹5 Lakh insurance coverage for handloom weavers.",
                reason: "Eligible for weaver-specific welfare protection."
            });
        }

        // 11. KCR Kit (Maternal Health)
        // Assume income-based eligibility for the kit
        if (income < 250000) {
            schemes.push({
                name: "KCR Kit",
                benefit: "Financial aid of ₹12,000 - ₹13,000 and 16 essential items.",
                reason: "Eligible for maternal and child health support."
            });
        }

        // 12. Mission Bhagiratha (Safe Drinking Water)
        // This is a universal benefit in Smart Villages
        schemes.push({
            name: "Mission Bhagiratha",
            benefit: "Daily 100 liters of treated tap water per person.",
            reason: "Universal village infrastructure benefit."
        });
        // 13. T-PRIDE (Entrepreneurship for SC/ST/PWD)
        if (income < 500000) {
            schemes.push({
                name: "T-PRIDE Scheme",
                benefit: "35% to 45% subsidy on business equipment/vehicles.",
                reason: "Eligible for industrial and entrepreneurship incentives."
            });
        }

        // 14. Telangana Yuva Vikasam (Higher Education)
        if (income < 300000) {
            schemes.push({
                name: "Yuva Vikasam Card",
                benefit: "₹5 Lakh credit guarantee for vocational training and higher studies.",
                reason: "Eligible for youth skill development and education support."
            });
        }

        // 15. PM-KUSUM (Solar Pumps for Farmers)
        if (land > 0 && income < 600000) {
            schemes.push({
                name: "PM-KUSUM Solar Support",
                benefit: "90% subsidy on solar-powered irrigation pumps.",
                reason: "Eligible as a land-owning farmer for renewable energy grants."
            });
        }

        // 16. Health & Wellness Universal Benefit
        // A universal scheme for village infrastructure
        schemes.push({
            name: "Palle Dawakhana Access",
            benefit: "Free diagnostic tests and 24/7 emergency clinical support.",
            reason: "Universal local healthcare infrastructure benefit."
        });
        // 17. Pashu Bima Yojana (Livestock Insurance)
        if (income < 300000 && land > 0) {
            schemes.push({
                name: "Pashu Bima Yojana",
                benefit: "Subsidized insurance for cattle and buffaloes (50-70% subsidy).",
                reason: "Eligible as a rural resident with land assets for livestock."
            });
        }

        // 18. Self-Employment Scheme for Rehabilitation
        if (income < 100000) {
            schemes.push({
                name: "National Safai Karamcharis Grant",
                benefit: "Loan up to ₹5 Lakhs at 4% interest for small business.",
                reason: "Eligible for low-income rehabilitation and startup support."
            });
        }

        // 19. PM-Suraj Portal (Credit Support)
        if (income < 300000) {
            schemes.push({
                name: "PM-SURAJ Support",
                benefit: "Direct credit support for marginalized entrepreneurs.",
                reason: "Eligible for social-economic upliftment credit line."
            });
        }

        // 20. Village Digital Literacy (Universal)
        schemes.push({
            name: "PMGDISHA Training",
            benefit: "Free 20-hour computer and digital financial literacy course.",
            reason: "Universal digital empowerment scheme for all villagers."
        });

        // 21. Dairy Entrepreneurship Development (DEDS)
        if (income < 400000 && land > 200) {
            schemes.push({
                name: "Dairy Development Subsidy",
                benefit: "25% to 33% back-ended capital subsidy on dairy equipment.",
                reason: "Eligible based on land area suitable for dairy infrastructure."
            });
        }

        res.json({ name: user.name, eligibleSchemes: schemes });
    } catch (err) {
        res.status(500).json({ error: "Server Error" });
    }
});
// PUT: Assign staff to a grievance
router.put('/assign-staff/:id', async (req, res) => {
    try {
        const { staffName } = req.body;
        const updatedGrievance = await Grievance.findByIdAndUpdate(
            req.params.id,
            { status: 'In Progress', assignedTo: staffName },
            { new: true }
        );
        res.json({ message: `Assigned to ${staffName}`, updatedGrievance });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST: Admin Login

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        if (user.password !== password) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        return res.status(200).json({
            success: true,
            role: user.role,
            name: user.name,
            id: user._id.toString()
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

router.post('/register', async (req, res) => {
    try {
        const newUser = new User({
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
            role: req.body.role || 'resident',
            income: req.body.income || 0,
            property: req.body.property || { areaSqFt: 0 },
            vehicles: req.body.vehicles || [],
            familyMembers: req.body.familyMembers || [],
            taxDetails: {
                pendingAmount: 0,
                status: 'Pending'
            }
        });

        await newUser.save();

        res.status(201).json({
            message: "User created successfully",
            user: newUser
        });

    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// backend/routes/adminRoutes.js
router.get('/all-residents', async (req, res) => {
    try {
        const residents = await User.find();
        res.json(residents); // This sends the data to your Checker
    } catch (err) {
        res.status(500).json({ error: "DB Fetch Failed" });
    }
});
router.put('/pay-tax/:id', async (req, res) => {
    try {
        await User.findByIdAndUpdate(req.params.id, {
            'taxDetails.status': 'Paid',
            'taxDetails.pendingAmount': 0
        });
        res.json({ message: "Tax status updated!" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// PUT: Update tax status to 'Paid'
router.put('/update-tax/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updatedUser = await User.findByIdAndUpdate(
            id,
            {
                'taxDetails.status': 'Paid',
                'taxDetails.pendingAmount': 0 // Reset dues once paid
            },
            { new: true } // Returns the updated document
        );
        res.json({ message: "Tax Collection Successful!", user: updatedUser });
    } catch (err) {
        res.status(500).json({ error: "Failed to update tax status" });
    }
});
// --- GRIEVANCE ROUTES & CONTROLLERS ---

/**
 * 1. POST: Raise a new complaint
 * Logic: Automatically assigns priority based on the category.
 */
router.post('/raise-issue', async (req, res) => {
    try {
        const { title, category, description, userId } = req.body;

        // 1. CALL THE AI SERVICE
        let aiRecommendation = { priority: 'Low', category: category };
        
        try {
            // This URL must match your running FastAPI address exactly
            const aiResponse = await axios.post('http://127.0.0.1:8000/analyze-issue', {
                text: description
            });
            
            // Overwrite recommendation with AI results
            aiRecommendation = aiResponse.data;
        } catch (aiErr) {
            console.error("AI Service connection failed. Using manual logic.");
        }

        // 2. CREATE GRIEVANCE WITH AI DATA
        const newIssue = new Grievance({
            title,
            description,
            user: userId,
            // We use the category from the AI, or fallback to the user's input
            category: aiRecommendation.category || category,
            // This is the "Smart" part: the priority is decided by the AI
            priority: aiRecommendation.priority, 
            status: 'Pending'
        });

        await newIssue.save();
        
        res.status(201).json({ 
            success: true, 
            message: "Complaint Logged!", 
            smartPriority: aiRecommendation.priority 
        });

    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
});

/**
 * 2. GET: Fetch all grievances
 * Logic: Sorts by High Priority first, then by the newest created.
 */
router.get('/all-issues', async (req, res) => {
    try {
        // Priority weight logic for sorting: High > Medium > Low
        const issues = await Grievance.find()
            .sort({ priority: 1, createdAt: -1 }); 
            
        res.json(issues);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

/**
 * 3. PUT: Assign staff to a grievance
 * Logic: Updates status to 'In Progress' and logs the staff name.
 */
router.put('/assign-staff/:id', async (req, res) => {
    try {
        const { staffName } = req.body;
        
        const updatedGrievance = await Grievance.findByIdAndUpdate(
            req.params.id,
            { 
                status: 'In Progress', 
                assignedTo: staffName,
                updatedAt: Date.now()
            },
            { new: true }
        );

        if (!updatedGrievance) return res.status(404).json({ message: "Grievance not found" });

        res.json({ 
            success: true, 
            message: `Issue assigned to ${staffName}`, 
            data: updatedGrievance 
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

/**
 * 4. PUT: Resolve a grievance
 * Logic: Finalizes the status to 'Resolved'.
 */
router.put('/resolve-issue/:id', upload.single('resolutionImage'), async (req, res) => {
    try {
        const { workerName, cost } = req.body;
        const amountSpent = Number(cost) || 0;

        // 1. Update the Grievance
        const grievance = await Grievance.findByIdAndUpdate(
            req.params.id,
            {
                status: 'Resolved',
                resolvedBy: workerName,
                resolutionImage: req.file ? req.file.path : null,
                resolvedAt: Date.now(),
                cost: amountSpent
            },
            { new: true }
        );

        if (!grievance) return res.status(404).json({ message: "Grievance not found" });

        // 2. Update the Village Fund
        // We use { } as the filter to find the first/only document
        const updatedFund = await VillageFund.findOneAndUpdate(
            {}, 
            { 
                $inc: { 
                    remainingBalance: -amountSpent, // Subtract from balance
                    [`spentBySector.${grievance.category || 'Others'}`]: amountSpent // Add to sector
                } 
            },
            { new: true, upsert: true } // upsert: true creates it if it doesn't exist
        );

        res.json({ success: true, grievance, updatedFund });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// GET: Revenue Analytics
router.get('/revenue-stats', async (req, res) => {
    try {
        const residents = await User.find();
        let collected = 0;
        let pending = 0;

        residents.forEach(r => {
            if (r.taxDetails?.status === 'Paid') {
                // Assuming you store paid amount somewhere or just use a fixed value
                collected += 5000;
            } else {
                pending += r.taxDetails?.pendingAmount || 0;
            }
        });

        res.json([
            { name: 'Collected Revenue', value: collected },
            { name: 'Pending Dues', value: pending }
        ]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;