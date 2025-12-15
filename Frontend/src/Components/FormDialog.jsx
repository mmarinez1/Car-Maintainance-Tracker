import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Grid from '@mui/material/Grid';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import { Box, Typography } from '@mui/material';
import { AddCar, UpdateCar } from '../api/DataService';



export default function FormDialog({ car, open, onClose }) {
 

  React.useEffect(() => {
    if (car)

      setDates({
        year: car.year ? dayjs(car.year) : null,
        inspection: car.inspection ? dayjs(car.inspection) : null,
        registration: car.registration ? dayjs(car.registration) : null,
        battery: car.parts?.[0]?.battery ? dayjs(car.parts[0].battery) : null,
        tires: car.parts?.[0]?.tires ? dayjs(car.parts[0].tires) : null,
        carWashed: car.parts?.[0]?.carWashed ? dayjs(car.parts[0].carWashed) : null,
        engine: car.parts?.[0]?.engine ? dayjs(car.parts[0].engine) : null,
        brakes: car.parts?.[0]?.brakes ? dayjs(car.parts[0].brakes) : null,
        oil: car.fluids?.[0]?.oil ? dayjs(car.fluids[0].oil) : null,
        windshield: car.fluids?.[0]?.windshield ? dayjs(car.fluids[0].windshield) : null,
        powerSteering: car.fluids?.[0]?.powerSteering ? dayjs(car.fluids[0].powerSteering) : null,
        coolant: car.fluids?.[0]?.coolant ? dayjs(car.fluids[0].coolant) : null
      });
  }, [car]);

  const [dates, setDates] = React.useState({
    year: null,
    inspection: null,
    registration: null,
    battery: null,
    tires: null,
    carWashed: null,
    engine: null,
    brakes: null,
    oil: null,
    windshield: null,
    powerSteering: null,
    coolant: null
  });

  const today = dayjs()
  const oldToday = dayjs("1990-01-01")

  const CallAddCar = async (req) => {
    try {
      await AddCar(req)
    }
    catch (e) { }
  }

  const EditCar = async (req) => {
    try{
      await UpdateCar(req)
    }
    catch (e) {}
  }
 const handleClose = () => onClose();

  const setDate = (field, value) => {
    setDates(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!dates.year) {
      alert("Year is required!");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const json = Object.fromEntries(formData.entries());

    // Convert number strings → actual numbers
    const numberFields = [
      "mileage"
    ];

    numberFields.forEach(f => {
      if (json[f]) json[f] = Number(json[f]);
    });

    // Convert Dayjs dates to strings (YYYY-MM-DD or YYYY-MM)
    const formatDate = (value, views) => {
      if (!value) return null;
      if (views.includes('day')) return value.format('YYYY-MM-DD');
      if (views.includes('month')) return value.format('YYYY-MM');
      if (views.includes('year')) return value.format('YYYY');
      return value.toString();
    }

    const payload = {
      CarId: json.CarId,
      make: json.make,
      model: json.model,
      year: dates.year ? formatDate(dates.year, ['year']) : null,
      registration: dates.registration ? formatDate(dates.registration, ['year', 'month']) : null,
      inspection: dates.inspection ? formatDate(dates.inspection, ['year', 'month']) : null,
      mileage: json.mileage,
      insurance: json.insurance,
      parts: [{
        battery: dates.battery ? formatDate(dates.battery, ['year', 'month']) : null,
        tires: dates.tires ? formatDate(dates.tires, ['year', 'month']) : null,
        carWashed: dates.carWashed ? formatDate(dates.carWashed, ['year', 'month']) : null,
        engine: dates.engine ? formatDate(dates.engine, ['year', 'month']) : null,
        brakes: dates.brakes ? formatDate(dates.brakes, ['year', 'month']) : null,
      }],
      fluids: [{
        oil: dates.oil ? formatDate(dates.oil, ['year', 'month', 'day']) : null,
        windshield: dates.windshield ? formatDate(dates.windshield, ['year', 'month', 'day']) : null,
        powerSteering: dates.powerSteering ? formatDate(dates.powerSteering, ['year', 'month', 'day']) : null,
        coolant: dates.coolant ? formatDate(dates.coolant, ['year', 'month', 'day']) : null,
      }]
    };
    if (car){
      EditCar(payload)
      console.log("Editing Car Info:", payload)
    }
    else{    
      CallAddCar(payload)
    console.log("Submitting Car:", payload);}

    handleClose();


  };

  return (
    <React.Fragment>
      <LocalizationProvider dateAdapter={AdapterDayjs}>

        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
          <DialogTitle>New Car</DialogTitle>

          <DialogContent>
            <DialogContentText>
              Please fill out all information about the vehicle.
            </DialogContentText>

            <form onSubmit={handleSubmit} id="car-form">
              <Box sx={{ p: 2, borderRadius: 2, border: "1px solid #ddd", mt: 2 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
                  Basic Car Information
                </Typography>

                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField required name="CarId" label="Car ID" fullWidth defaultValue={car?.CarId || ""} />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField required name="make" label="Make" fullWidth defaultValue={car?.make || ""} />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField required name="model" label="Model" fullWidth defaultValue={car?.model || ""} />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <DatePicker
                      required
                      label="Year"
                      views={['year']}
                      value={dates.year}
                      onChange={(v) => setDate('year', v)}
                      maxDate={today}
                      minDate={oldToday}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <DatePicker
                      label="Registration"
                      views={['year', 'month']}
                      value={dates.registration}
                      onChange={(v) => setDate('registration', v)}
                      maxDate={today}
                      minDate={oldToday}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <DatePicker
                      label="Inspection"
                      views={['year', 'month']}
                      value={dates.inspection}
                      onChange={(v) => setDate('inspection', v)}
                      maxDate={today}
                      minDate={oldToday}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField required name="mileage" label="Mileage" fullWidth type="number" defaultValue={car?.mileage || ""} />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField required name="insurance" label="Insurance Company" fullWidth defaultValue={car?.insurance || ""} />
                  </Grid>
                </Grid>
              </Box>


              {/* Parts Section */}
              <Accordion sx={{ mt: 2 }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <strong>Parts</strong>
                </AccordionSummary>

                <AccordionDetails>
                  <DialogContentText sx={{ mb: 2 }}>
                    Please enter the Month and Year the part was replaced or installed.
                  </DialogContentText>

                  <Grid container spacing={2}>

                    <Grid item xs={6} sm={4}>
                      <DatePicker
                        label="Battery"
                        views={['year', 'month']}
                        value={dates.battery}
                        onChange={(v) => setDate('battery', v)}
                        maxDate={today}
                        minDate={oldToday}
                      />
                    </Grid>

                    <Grid item xs={6} sm={4}>
                      <DatePicker
                        label="Tires"
                        views={['year', 'month']}
                        value={dates.tires}
                        onChange={(v) => setDate('tires', v)}
                        maxDate={today}
                        minDate={oldToday}
                      />
                    </Grid>

                    <Grid item xs={6} sm={4}>
                      <DatePicker
                        label="Car Washed"
                        views={['year', 'month']}
                        value={dates.carWashed}
                        onChange={(v) => setDate('carWashed', v)}
                        maxDate={today}
                        minDate={oldToday}
                      />
                    </Grid>

                    <Grid item xs={6} sm={4}>
                      <DatePicker
                        label="Engine"
                        views={['year', 'month']}
                        value={dates.engine}
                        onChange={(v) => setDate('engine', v)}
                        maxDate={today}
                        minDate={oldToday}
                      />
                    </Grid>

                    <Grid item xs={6} sm={4}>
                      <DatePicker
                        label="Brakes"
                        views={['year', 'month']}
                        value={dates.brakes}
                        onChange={(v) => setDate('brakes', v)}
                        maxDate={today}
                        minDate={oldToday}
                      />
                    </Grid>

                  </Grid>
                </AccordionDetails>
              </Accordion>



              {/* Fluids Section */}
              <Accordion sx={{ mt: 2 }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <strong>Fluids</strong>
                </AccordionSummary>

                <AccordionDetails>
                  <DialogContentText sx={{ mb: 2 }}>
                    Please enter the exact day these were refilled.
                  </DialogContentText>

                  <Grid container spacing={2}>
                    <Grid item xs={6} sm={3}>
                      <DatePicker
                        label="Oil"
                        views={['year', 'month', 'day']}
                        value={dates.oil}
                        onChange={(v) => setDate('oil', v)}
                        maxDate={today}
                        minDate={oldToday}
                      />
                    </Grid>

                    <Grid item xs={6} sm={3}>
                      <DatePicker
                        label="Windshield"
                        views={['year', 'month', 'day']}
                        value={dates.windshield}
                        onChange={(v) => setDate('windshield', v)}
                        maxDate={today}
                        minDate={oldToday}
                      />
                    </Grid>

                    <Grid item xs={6} sm={3}>
                      <DatePicker
                        label="Power Steering"
                        views={['year', 'month', 'day']}
                        value={dates.powerSteering}
                        onChange={(v) => setDate('powerSteering', v)}
                        maxDate={today}
                        minDate={oldToday}
                      />
                    </Grid>

                    <Grid item xs={6} sm={3}>
                      <DatePicker
                        label="Coolant"
                        views={['year', 'month', 'day']}
                        value={dates.coolant}
                        onChange={(v) => setDate('coolant', v)}
                        maxDate={today}
                        minDate={oldToday}
                      />
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>



            </form>
          </DialogContent>

          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" form="car-form">Submit</Button>
          </DialogActions>
        </Dialog>
      </LocalizationProvider>
    </React.Fragment>
  );
}
