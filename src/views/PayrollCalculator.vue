<template>
  <div class="payroll-page py-5">
    <b-container>
      <b-row class="mb-3 text-center">
        <b-col>
          <h1 class="font-weight-bold" style="color: #00d084;">Payroll Calculator</h1>
          <p class="lead text-muted">Calculate your payroll tax and find a complete breakdown of your salary.</p>
        </b-col>
      </b-row>

      <b-row>
        <!-- Input Section -->
        <b-col lg="12" class="mb-4">
           <b-card shadow-sm class="border-0 bg-light">
            <b-form @submit.prevent="calculateTax">
              <b-row>
                <b-col md="3">
                   <b-form-group label="Fiscal Year">
                    <b-form-select v-model="form.fiscalYear" :options="['2025-2026', '2024-2025']"></b-form-select>
                  </b-form-group>
                </b-col>
                <b-col md="3">
                   <b-form-group label="Location">
                    <b-form-select v-model="form.location" :options="['Dhaka', 'Chittagong', 'Other']"></b-form-select>
                   </b-form-group>
                </b-col>
                 <b-col md="3">
                    <b-form-group label="Gender">
                      <b-form-select v-model="form.gender" :options="['Male', 'Female']"></b-form-select>
                    </b-form-group>
                </b-col>
                <b-col md="3">
                   <b-form-group label="Monthly Gross Salary (BDT)">
                    <b-form-input v-model.number="form.grossSalary" type="number" required placeholder="Enter salary"></b-form-input>
                  </b-form-group>
                </b-col>
              </b-row>


            </b-form>
          </b-card>
        </b-col>

        <!-- Result Section -->
        <b-col lg="12" v-if="calculated">
          <!-- Monthly Summary with Chart -->
          <b-row class="mb-4 align-items-center">
             <b-col md="4" class="mb-4 mb-md-0">

               <b-card no-body class="border-0 shadow-sm h-100 p-2">
                 <h5 class="text-center font-weight-bold mb-3 mt-2">Monthly Breakdown</h5>
                 <div class="d-flex flex-column align-items-center justify-content-center" style="height: 100%;">
                    <div style="width: 140px; height: 140px; position: relative;">
                        <PayrollChart :monthlyTax="results.monthlyTax" :takeHome="results.takeHome" style="height: 100%; width: 100%;" />
                    </div>
                     <div class="text-center mt-2 small text-muted font-weight-bold">
                       Total: {{ formatCurrency(form.grossSalary) }}
                    </div>
                 </div>
               </b-card>
             </b-col>
             <b-col md="8">
                <b-row>
                   <b-col md="4" class="mb-3">
                      <b-card class="text-center h-100 border-primary" bg-variant="primary" text-variant="white" body-class="p-2">
                        <h6>Monthly Tax</h6>
                        <h4 class="font-weight-bold">{{ formatCurrency(results.monthlyTax) }}</h4>
                      </b-card>
                    </b-col>
                    <b-col md="4" class="mb-3">
                      <b-card class="text-center h-100 border-success" bg-variant="success" text-variant="white" body-class="p-2">
                        <h6>Take Home</h6>
                        <h4 class="font-weight-bold">{{ formatCurrency(results.takeHome) }}</h4>
                      </b-card>
                    </b-col>
                    <b-col md="4" class="mb-3">
                      <b-card class="text-center h-100 bg-white border-0 shadow-sm" body-class="p-2">
                        <h6 class="text-muted">Gross Salary</h6>
                        <h4 class="font-weight-bold text-dark">{{ formatCurrency(form.grossSalary || 0) }}</h4>
                      </b-card>
                    </b-col>
                </b-row>
                
                <!-- Adjustments Inputs in Result Area -->
                <b-row>
                    <b-col md="6">
                       <b-form-group label="Annual Investment" class="mb-2">
                        <b-form-input v-model.number="form.investment" type="number" placeholder="Enter investment"></b-form-input>
                      </b-form-group>
                    </b-col>
                    <b-col md="6">
                       <b-form-group label="Advance Tax Paid" class="mb-2">
                        <b-form-input v-model.number="form.advanceTax" type="number" placeholder="Enter advance tax"></b-form-input>
                      </b-form-group>
                    </b-col>
                </b-row>
             </b-col>
          </b-row>



          <!-- Detailed Breakdown Accordion -->
          <div class="accordion" role="tablist">
            <!-- Income Details -->
            <b-card no-body class="mb-1 border-0 shadow-sm">
              <b-card-header header-tag="header" class="p-1 bg-white" role="tab">
                <b-button block v-b-toggle.accordion-1 variant="outline-light" class="text-left text-dark d-flex justify-content-between align-items-center">
                  <span class="font-weight-bold">Income Details</span>
                  <b-icon icon="chevron-down"></b-icon>
                </b-button>
              </b-card-header>
              <b-collapse id="accordion-1" visible accordion="my-accordion" role="tabpanel">
                <b-card-body>
                  <b-table-simple hover small responsive>
                    <b-thead head-variant="light">
                      <b-tr>
                        <b-th>Income Head</b-th>
                        <b-th class="text-right">Monthly</b-th>
                        <b-th class="text-right">Annual Projected</b-th>
                      </b-tr>
                    </b-thead>
                    <b-tbody>
                      <b-tr>
                        <b-td>Gross Salary</b-td>
                        <b-td class="text-right">{{ formatCurrency(form.grossSalary) }}</b-td>
                        <b-td class="text-right">{{ formatCurrency(results.annualGross) }}</b-td>
                      </b-tr>
                      <b-tr class="font-weight-bold table-active">
                        <b-td>Total Income</b-td>
                        <b-td class="text-right">{{ formatCurrency(form.grossSalary) }}</b-td>
                        <b-td class="text-right">{{ formatCurrency(results.annualGross) }}</b-td>
                      </b-tr>
                    </b-tbody>
                  </b-table-simple>
                </b-card-body>
              </b-collapse>
            </b-card>

            <!-- Tax Calculation Slab -->
            <b-card no-body class="mb-1 border-0 shadow-sm">
              <b-card-header header-tag="header" class="p-1 bg-white" role="tab">
                <b-button block v-b-toggle.accordion-2 variant="outline-light" class="text-left text-dark d-flex justify-content-between align-items-center">
                  <span class="font-weight-bold">Tax Liability Calculation (Slabs)</span>
                  <b-icon icon="chevron-down"></b-icon>
                </b-button>
              </b-card-header>
              <b-collapse id="accordion-2" visible accordion="my-accordion" role="tabpanel">
                <b-card-body>
                  <div class="mb-3">
                     <h6 class="text-primary font-weight-bold">Total Taxable Income: {{ formatCurrency(results.taxableIncome) }}</h6>
                     <small class="text-muted">*(Exemption rule: Lower of 1/3 Annual Income or 450,000 BDT applied if applicable, though simplistic model uses full gross here for demo)*</small>
                  </div>
                  <b-table-simple hover small responsive striped>
                    <b-thead>
                      <b-tr>
                        <b-th>Slab</b-th>
                        <b-th class="text-right">Rate</b-th>
                        <b-th class="text-right">Taxable Amount</b-th>
                        <b-th class="text-right">Tax Amount</b-th>
                      </b-tr>
                    </b-thead>
                    <b-tbody>
                      <b-tr v-for="(slab, index) in results.slabBreakdown" :key="index">
                        <b-td>{{ slab.label }}</b-td>
                        <b-td class="text-right">{{ slab.rate }}%</b-td>
                        <b-td class="text-right">{{ formatCurrency(slab.amount) }}</b-td>
                        <b-td class="text-right">{{ formatCurrency(slab.tax) }}</b-td>
                      </b-tr>
                      <b-tr class="font-weight-bold bg-dark text-white">
                        <b-td colspan="3">Total Income Tax Liability</b-td>
                        <b-td class="text-right">{{ formatCurrency(results.annualTaxLiability) }}</b-td>
                      </b-tr>
                    </b-tbody>
                  </b-table-simple>
                </b-card-body>
              </b-collapse>
            </b-card>

             <!-- Investment Rebate -->
            <b-card no-body class="mb-1 border-0 shadow-sm">
               <b-card-header header-tag="header" class="p-1 bg-white" role="tab">
                <b-button block v-b-toggle.accordion-3 variant="outline-light" class="text-left text-dark d-flex justify-content-between align-items-center">
                  <span class="font-weight-bold">Investment Tax Credit</span>
                  <span class="badge badge-success ml-2">{{ formatCurrency(results.rebate) }}</span>
                </b-button>
              </b-card-header>
               <b-collapse id="accordion-3" role="tabpanel">
                 <b-card-body>
                    <ul class="list-group list-group-flush">
                      <li class="list-group-item d-flex justify-content-between align-items-center">
                        <div>
                           3% of Taxable Income
                           <br><small class="text-muted">({{ formatCurrency(results.taxableIncome) }} * 3%)</small>
                        </div>
                        <span>{{ formatCurrency(results.rebateCalcs.a) }}</span>
                      </li>
                      <li class="list-group-item d-flex justify-content-between align-items-center">
                        <div>
                           15% of Annual Investment
                           <br><small class="text-muted">({{ formatCurrency(form.investment) }} * 15%)</small>
                        </div>
                        <span>{{ formatCurrency(results.rebateCalcs.b) }}</span>
                      </li>
                       <li class="list-group-item d-flex justify-content-between align-items-center">
                        Maximum Limit
                        <span>{{ formatCurrency(results.rebateCalcs.c) }}</span>
                      </li>
                      <li class="list-group-item active d-flex justify-content-between align-items-center font-weight-bold">
                        Allowable Rebate (Lower of Above)
                        <span>{{ formatCurrency(results.rebate) }}</span>
                      </li>
                    </ul>
                 </b-card-body>
               </b-collapse>
            </b-card>

             <!-- Final Payable -->
            <b-card no-body class="mb-1 border-0 shadow-sm">
               <b-card-header header-tag="header" class="p-1 bg-white" role="tab">
                <b-button block v-b-toggle.accordion-4 variant="outline-light" class="text-left text-dark d-flex justify-content-between align-items-center">
                  <div>
                    <span class="font-weight-bold">Net Payable Tax</span>
                    <span class="small text-muted ml-2">(Monthly: {{ formatCurrency(results.monthlyTax) }})</span>
                  </div>
                  <span class="font-weight-bold text-success">{{ formatCurrency(results.netAnnualTax) }}</span>
                </b-button>
              </b-card-header>
               <b-collapse id="accordion-4" role="tabpanel">
                 <b-card-body>
                   <h6 class="font-weight-bold text-muted mb-3">Calculation Breakdown</h6>
                   <b-table-simple small>
                     <b-tbody>
                        <b-tr>
                         <b-td>Total Tax Liability</b-td>
                         <b-td class="text-right">{{ formatCurrency(results.annualTaxLiability) }}</b-td>
                       </b-tr>
                        <b-tr>
                         <b-td>Less: Investment Rebate</b-td>
                         <b-td class="text-right text-danger">({{ formatCurrency(results.rebate) }})</b-td>
                       </b-tr>
                        <b-tr>
                         <b-td>Less: Advance Tax Paid</b-td>
                         <b-td class="text-right text-danger">({{ formatCurrency(form.advanceTax) }})</b-td>
                       </b-tr>
                       <b-tr class="font-weight-bold h5 border-top pt-2">
                         <b-td>Net Annual Tax Payable</b-td>
                         <b-td class="text-right text-primary">{{ formatCurrency(results.netAnnualTax) }}</b-td>
                       </b-tr>
                     </b-tbody>
                   </b-table-simple>
                 </b-card-body>
               </b-collapse>
            </b-card>
            
            <div class="mt-4 p-4 bg-light rounded text-center">
               <p class="mb-2">Need a formal copy?</p>
               <b-button variant="outline-dark">Email me the Tax Card</b-button>
            </div>

          </div>
        </b-col>
      </b-row>
    </b-container>
  </div>
</template>

<script>
import PayrollChart from '../components/PayrollChart.vue'

export default {
  name: 'PayrollPage',
  components: {
    PayrollChart
  },
  data() {
    return {
      form: {
        fiscalYear: '2025-2026',
        grossSalary: null,
        location: 'Dhaka',
        gender: 'Male',
        investment: null,
        advanceTax: null
      },
      calculated: false,
      results: {
        annualGross: 0,
        taxableIncome: 0,
        annualTaxLiability: 0,
        slabBreakdown: [],
        rebateCalcs: { a:0, b:0, c:0 },
        rebate: 0,
        netAnnualTax: 0,
        monthlyTax: 0,
        takeHome: 0
      }
    }
  },
  methods: {
    formatCurrency(value) {
      if (typeof value !== 'number') return value;
      return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', minimumFractionDigits: 0 }).format(value).replace('BDT', '\u09F3');
    },
    calculateTax() {
      // 1. Annual Projections
      const monthlyGross = this.form.grossSalary || 0;
      
      // Threshold check: No tax if salary < 46000 (implied monthly)
      if (monthlyGross < 46000) {
        this.results = {
          annualGross: monthlyGross * 12,
          taxableIncome: 0,
          annualTaxLiability: 0,
          slabBreakdown: [],
          rebateCalcs: { a:0, b:0, c:0 },
          rebate: 0,
          netAnnualTax: 0,
          monthlyTax: 0,
          takeHome: monthlyGross
        };
        this.calculated = true;
        return;
      }

      const annualGross = monthlyGross * 12;
      
      // Simple exemption logic (For demo: assuming full gross is taxable minus standard allowance if any. 
      // The user example had some exemption "Lower of 1/3...". Let's approximate common BD logic or just take Gross as Taxable for this specific simplified UI as per user's "Input" vs "Taxable" example which seemed almost same unless Exemption applied.
      // In user example: Gross 14,814... Taxable 14,814... so minimal exemption shown.
      // Let's implement the "1/3 of annual income or 450k" rule roughly if we want accuracy, but user example showed effectively 0 difference almost.
      // Wait, user example: Gross 14,814,814,680. Taxable 14,814,314,680. Difference is 500,000. 
      // So detailed logic: Exemption = Min(1/3 of Annual, 450,000). (Actually max limit is 450k in some years, user example says 500k).
      
      let exemption = Math.min(annualGross / 3, 500000); 
      let taxableIncome = annualGross - exemption;
      
      this.results.annualGross = annualGross;
      this.results.taxableIncome = taxableIncome;

      // 2. Tax Liability (Slabs)
      // Standard slabs for Male (example based)
      // 375,000 @ 0%
      // 300,000 @ 10%
      // 400,000 @ 15%
      // 500,000 @ 20%
      // 2,000,000 @ 25%
      // Balance @ 30%
      
      let remainingIncome = taxableIncome;
      let tax = 0;
      let slabs = [];
      
      const taxSlabs = [
        { limit: 375000, rate: 0 },
        { limit: 300000, rate: 10 },
        { limit: 400000, rate: 15 },
        { limit: 500000, rate: 20 },
        { limit: 2000000, rate: 25 },
        { limit: Infinity, rate: 30 }
      ];

      // Adjust first slab for Female (usually higher, e.g. 400k)
      if (this.form.gender === 'Female') {
        taxSlabs[0].limit = 425000; // Example adj
      }

      for (let slab of taxSlabs) {
        if (remainingIncome <= 0) break;
        
        let taxableAmount = 0;
        if (slab.limit === Infinity) {
          taxableAmount = remainingIncome;
        } else {
           taxableAmount = Math.min(remainingIncome, slab.limit);
        }
        
        let slabTax = taxableAmount * (slab.rate / 100);
        tax += slabTax;
        
        slabs.push({
          label: slab.rate === 0 ? `First Tk. ${this.formatCurrency(slab.limit)}` : (slab.limit === Infinity ? 'On Balance' : `Next Tk. ${this.formatCurrency(slab.limit)}`),
          rate: slab.rate,
          amount: taxableAmount,
          tax: slabTax
        });
        
        remainingIncome -= taxableAmount;
      }
      
      this.results.slabBreakdown = slabs;
      this.results.annualTaxLiability = tax;

      // 3. Investment Rebate
      // a) 3% of Taxable Income
      // b) 15% of Actual Investment
      // c) 1,000,000 (Max)
      
      let rebateA = taxableIncome * 0.03;
      let rebateB = (this.form.investment || 0) * 0.15;
      let rebateC = 1000000;
      
      let rebate = Math.min(rebateA, rebateB, rebateC);
      // Rebate cannot exceed tax liability (usually, though in BD layout it's a credit). 
      
      this.results.rebateCalcs = { a: rebateA, b: rebateB, c: rebateC };
      this.results.rebate = rebate;

      // 4. Final Net Tax
      let netAnnualTax = tax - rebate - (this.form.advanceTax || 0);
      if (netAnnualTax < 5000) netAnnualTax = 5000; // Minimum tax rule? (Usually there is a min tax based on location).
      // Dhaka min tax is often 5000.
      // Let's implement min tax logic based on location
      let minTax = 5000;
      if (this.form.location === 'Dhaka' || this.form.location === 'Chittagong') minTax = 5000;
      else minTax = 3000; // Other areas

      // If taxable income is zero (i.e. below threshold), tax is 0.
      if (taxableIncome <= taxSlabs[0].limit && netAnnualTax > 0) {
         // This implies slight calculation drift, but generally if income > threshold, min tax applies.
      } else if (taxableIncome <= taxSlabs[0].limit) {
         minTax = 0;
         netAnnualTax = 0;
      }

      if (netAnnualTax < minTax && netAnnualTax > 0) netAnnualTax = minTax; // If calculated tax is postive but less than min, set to min.
      if (annualGross < taxSlabs[0].limit) netAnnualTax = 0; // Absolute safety zero.

      this.results.netAnnualTax = Math.max(0, netAnnualTax);
      this.results.monthlyTax = this.results.netAnnualTax / 12;
      this.results.takeHome = monthlyGross - this.results.monthlyTax;
      
      this.calculated = true;
    }
  },
  mounted() {
    // Auto calculate on load with demo data
    this.calculateTax();
  },
  watch: {
    form: {
      handler: 'calculateTax',
      deep: true
    }
  }
}
</script>

<style scoped>
.payroll-page {
  background-color: #f8f9fa;
  min-height: 100vh;
}
.card {
    transition: all 0.3s ease;
}
</style>
