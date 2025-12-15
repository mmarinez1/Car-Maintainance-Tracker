import { useEffect, useState } from "react";
import { Box, TextField, MenuItem, Button } from "@mui/material";
import MechCard from "./MechCard";
import { FindRole, Mechs, updateFavMechs, getFavMechs } from "../api/DataService";
import Snackbar from '@mui/material/Snackbar';
import SplitButton from "./SplitButton";
import AddMechButton from "./AddMechButton";
import { useNavigate } from "react-router";



export default function SearchWithCategory() {
  const [search, setSearch] = useState("");
  const [error, setError] = useState(false);
  const [list, setList] = useState([]);
  const [role, setRole] = useState(false)
  const [toggleAdding, toggle] = useState(false)
  const navigate = useNavigate();
  const [favoritedIds, setFavoritedIds] = useState([]);

  const handleFavoriteToggle = (mechId) => {
    setFavoritedIds((prev) =>
      prev.includes(mechId)
        ? prev.filter((id) => id !== mechId) // remove if already favorited
        : [...prev, mechId] // add if not favorited
    );
  };

  const loadList = async () => {
    try {
      const res = await Mechs();
      if (!res) return setError(true);

      setList(res);
    } catch (e) {
      console.log(e);
      setError(true);
    }
  };

const sendFavorites = async (req) => {
  try {
    if (!Array.isArray(req)) {
      console.warn("sendFavorites called with non-array", req);
      return;
    }

    // optionally skip empty arrays
    if (req.length === 0) {
      console.log("No favorites to send");
      return;
    }

    const res = await updateFavMechs({ favoriteMechs: req });
    console.log("Favorites updated:", res);
  } catch (e) {
    console.error("Error sending favorites:", e);
  }
};

const handleClick = async () => {
  toggle((prev) => !prev); // toggle first

  if (!toggleAdding) {
    // we just switched to "true", no sending needed
    return;
  }

  // we're switching to false, send favorites
  try {
    if (Array.isArray(favoritedIds)) {
      await sendFavorites(favoritedIds);
    } else {
      console.warn("favoritedIds is not an array:", favoritedIds);
    }
  } catch (e) {
    console.error("Error in handleClick while sending favorites:", e);
  }

  console.log("Current favorites:", favoritedIds);
};

  const getRole = async () => {
    try {
      const res = await FindRole()
      console.log(res === "Mechanic")
      if (res === "Mechanic"){
        setRole(true)
      }
    }
    catch(e) {console.log(e)}
  }
  const getFavMechanics = async () => {
    try {
      const res = await getFavMechs()
      console.log("Backend Saved Favorite:",res.data)
    // Extract IDs from the "mechanics" array
    const ids = Array.isArray(res.data.mechanics)
      ? res.data.mechanics.map(m => m.mechId)
      : [];

    setFavoritedIds(ids);
    console.log("Current favorites:", ids);
    }
    catch(e) {console.log(e)}
  }

  useEffect(() => {
    loadList();
    getRole()
    getFavMechanics()
  }, []);

const sortMechanics = (type) => {
  let filtered = [...list];

  if (search) {
    // Only consider mechanics who offer the selected service
    filtered = filtered.map((mech) => {
      const matchingServices = mech.Service.filter(
        (srv) => srv.name === search
      );
      return { ...mech, matchingServices };
    });
  }

  switch (type) {
    case "Price":
      filtered.sort((a, b) => {
        // If service is selected, use its price; otherwise fallback to min price
        const aPrice =
          search && a.matchingServices.length
            ? Math.min(...a.matchingServices.map((s) => s.price))
            : Math.min(...a.Service.map((s) => s.price));

        const bPrice =
          search && b.matchingServices.length
            ? Math.min(...b.matchingServices.map((s) => s.price))
            : Math.min(...b.Service.map((s) => s.price));

        return aPrice - bPrice;
      });
      break;

case "Favorites":
  filtered.sort((a, b) => {
    const aFav = favoritedIds.includes(a.mechId) ? 1 : 0;
    const bFav = favoritedIds.includes(b.mechId) ? 1 : 0;

    // First priority: favorited items
    if (bFav !== aFav) return bFav - aFav;

    // Secondary sort: rating (highest first)
    return b.rating - a.rating;
  });
  break;

  }

  // Put mechanics with the service first, then the rest
  if (search) {
    const withService = filtered.filter((mech) => mech.matchingServices.length);
    const withoutService = filtered.filter((mech) => !mech.matchingServices.length);
    filtered = [...withService, ...withoutService];
  }

  setList(filtered);
};


  // Flatten ALL services from ALL mechanics
const serviceOptions = [...new Map(
  list.flatMap((mech) =>
    mech.Service.map((srv) => [srv.name, { label: srv.name, value: srv.name }])
  )
).values()];


  return (
    <Box sx={{ width: "90%", p: 3,  background:"pink"}}>
  <Snackbar
    anchorOrigin={{ vertical: "top", horizontal: "center" }}
    open={error}
    onClose={() => setError(false)}
    message="No Mechanics Found"
    autoHideDuration={5000}
  />

  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 2,            // spacing between TextField and SplitButton
      mb: 3,
    }}
  >
    {/* Left side controls */}
    <TextField
      select
      variant="outlined"
      color="success"
      label="Select Service"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search by Service…"
      sx={{ minWidth: 200, flex: 1 }} // makes it expand nicely
    >
{[...new Map(serviceOptions.map(opt => [opt.value, opt])).values()].map(option => (
  <MenuItem key={option.value} value={option.value}>
    {option.label}
  </MenuItem>
))}

    </TextField>

    <SplitButton onSortChange={sortMechanics} />


    {/* Push this button to the far right */}

{role ? (
  <Button
      variant="contained"
      onClick={() =>
        navigate("/store", { state: { role } })   // 👈 passing role
      }
    >
      Edit Your Store Page
    </Button>
) : (
  <Box sx={{ marginLeft: "auto" }}>
    <AddMechButton />
  </Box>
)}

    

  </Box>
  <center>
  <Button onClick={handleClick} color="error" variant="contained">{toggleAdding ? "Submit Favorites" : "Favorite Mechanics"}</Button>
  </center>
      {/* Results Section */}
      <Box sx={{ mt: 2 }}>
        {list.map((mech) => (
          <MechCard
            key={mech.mechId}
            company={mech.StoreName}
            link={mech.StoreLink}
            location={mech.location}
            rating={mech.rating}
            services={mech.Service}
            adFavs = {toggleAdding}
            isFavorited={favoritedIds.includes(mech.mechId)}
            onFavoriteToggle={() => handleFavoriteToggle(mech.mechId)}
          />
        ))}
      </Box>
    </Box>
  );
}
