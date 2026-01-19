<script>
import { Doughnut } from 'vue-chartjs'

export default {
  extends: Doughnut,
  props: {
    monthlyTax: {
      type: Number,
      required: true
    },
    takeHome: {
      type: Number,
      required: true
    }
  },
  watch: {
    monthlyTax() {
      this.renderChartData()
    },
    takeHome() {
      this.renderChartData()
    }
  },
  mounted() {
    this.renderChartData()
  },
  methods: {
    renderChartData() {
      this.renderChart({
        labels: ['One-time Tax', 'Take Home'],
        datasets: [
          {
            backgroundColor: ['#00d084', '#1e1e2f'],
            data: [this.monthlyTax, this.takeHome]
          }
        ]
      }, {
        responsive: true,
        maintainAspectRatio: false,
        legend: {
            display: false
        },
        cutoutPercentage: 70
      })
    }
  }
}
</script>
