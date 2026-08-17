const handleTrack = async (e) => {
    e.preventDefault();
    setError('');
    setShipment(null);

    try {
      const response = await fetch(`https://smart-shipment-tracking-aj5k.onrender.com/api/track/${id}`);
      const data = await response.json();

      if (response.ok) {
        setShipment(data);
      } else {
        setError(data.message || 'Shipment ID not found!');
      }
    } catch (err) {
      setError('Server Error! Please try again later.');
    }
  };