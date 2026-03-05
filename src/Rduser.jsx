import axios from "axios";
import { useState, useEffect } from "react";
import Button from "react-bootstrap/esm/Button";
import { FaTrash } from "react-icons/fa";
import { FaPencilAlt } from "react-icons/fa";
import { FaRegAddressBook } from "react-icons/fa";
import { FaEye } from "react-icons/fa";

import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
export default function Rduser() {
  const [cs, setCs] = useState([]);
  const [pcs, setPcs] = useState([]);
  const [total, setTotalAmt] = useState([]);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [rid, setRid] = useState(0);
  const [nm, setName] = useState("");
  const [mb, setMb] = useState(0);
  const [addr, setAddr] = useState("");
  const [dob, setDob] = useState("");
  const [gen, setGen] = useState("");
  const [ocp, setOcp] = useState("");
  const [rddate, setRddate] = useState("");
  const [rdamt, setRdamt] = useState("");
  const [acno, setAcno] = useState("");
  const [adharno, setAdhar] = useState("");
  const [panno, setPan] = useState("");
  const [nname, setNname] = useState("");
  const [naddr, setNaddr] = useState("");
  const [nadharno, setNadhar] = useState("");
  const [npanno, setNpan] = useState("");
  const getnm = (e) => {
    setName(e.target.value);
  };
  const getmb = (e) => {
    setMb(e.target.value);
  };
  const getaddr = (e) => {
    setAddr(e.target.value);
  };
  const getdob = (e) => {
    setDob(e.target.value);
  };
  const getgen = (e) => {
    setGen(e.target.value);
  };
  const getocp = (e) => {
    setOcp(e.target.value);
  };
  const getrddate = (e) => {
    setRddate(e.target.value);
  };
  const getrdamt = (e) => {
    setRdamt(e.target.value);
  };
  const getacno = (e) => {
    setAcno(e.target.value);
  };
  const getadharno = (e) => {
    setAdhar(e.target.value);
  };
  const getpanno = (e) => {
    setPan(e.target.value);
  };
  const getnname = (e) => {
    setNname(e.target.value);
  };
  const getnaddr = (e) => {
    setNaddr(e.target.value);
  };
  const getnadharno = (e) => {
    setNadhar(e.target.value);
  };
  const getnpanno = (e) => {
    setNpan(e.target.value);
  };
  //update
  const [ushow, setUShow] = useState(false);
  const handleUClose = () => setUShow(false);
  const handleUShow = () => setUShow(true);
  const ugetnm = (e) => {
    setName(e.target.value);
  };
  const ugetaddr = (e) => {
    setAddr(e.target.value);
  };
  const ugetdob = (e) => {
    setDob(e.target.value);
  };
  const ugetgen = (e) => {
    setGen(e.target.value);
  };
  const ugetocp = (e) => {
    setOcp(e.target.value);
  };
  const ugetrddate = (e) => {
    setRddate(e.target.value);
  };
  const ugetrdamt = (e) => {
    setRdamt(e.target.value);
  };
  const ugetacno = (e) => {
    setAcno(e.target.value);
  };
  const ugetadharno = (e) => {
    setAdhar(e.target.value);
  };
  const ugetpanno = (e) => {
    setPan(e.target.value);
  };
  const ugetnname = (e) => {
    setNname(e.target.value);
  };
  const ugetnaddr = (e) => {
    setNaddr(e.target.value);
  };
  const ugetnadharno = (e) => {
    setNadhar(e.target.value);
  };
  const ugetnpanno = (e) => {
    setNpan(e.target.value);
  };
  //passbook
  const [pshow, setPShow] = useState(false);
  const handlePClose = () => setPShow(false);
  const handlePShow = () => setPShow(true);
  const [lday, setLday] = useState("");
  const [famt, setFamt] = useState("");
  const pgetrddate = (e) => {
    setRddate(e.target.value);
  };
  const pgetrdamt = (e) => {
    setRdamt(e.target.value);
  };
  const prid = (e) => {
    setRid(e.target.value);
  };
  const pgetlday = (e) => {
    setLday(e.target.value);
  };
  const pgetfamt = (e) => {
    setFamt(e.target.value);
  };
  //passbook entry
  const [peshow, setPeShow] = useState(false);
  const handlePeClose = () => setPeShow(false);
  const handlePeShow = () => setPeShow(true);

  function getpentry(rid, rnm) {
    setRid(rid);
    setName(rnm);
    handlePeShow();
    pentry(rid);
  }
  function getId(
    rid,
    name,
    addr,
    dob,
    gen,
    ocp,
    acno,
    adharno,
    panno,
    rdamt,
    rddate,
    nname,
    naddr,
    nadharno,
    npanno,
  ) {
    setRid(rid);
    setName(name);
    setAddr(addr);
    setDob(dob);
    setGen(gen);
    setOcp(ocp);
    setAcno(acno);
    setAdhar(adharno);
    setPan(panno);
    setRdamt(rdamt);
    setRddate(rddate);
    setNname(nname);
    setNaddr(naddr);
    setNadhar(nadharno);
    setNpan(npanno);
    handleUShow();
  }

  function passbook(rid, rdamt, rddate) {
    console.log(rid, rdamt, rddate);
    setRid(rid);
    setRdamt(rdamt);
    setRddate(rddate);
    handlePShow();
  }

  const pentry = (id) => {
    axios.get("http://localhost:8080/passbookById/" + id).then((res) => {
      setPcs(res.data);
      const total = res.data.reduce((sum, item) => sum + Number(item.rdamt), 0);
      console.log("Total Amount Paid:", total);
      setTotalAmt(total);
    });
  };
  const del = (id) => {
    axios.delete("http://localhost:8080/del/" + id).then((res) => {
      console.log(res.data);
      if (res.data.status === 200) {
        alert("Delete success..");
        rduser();
        setShow(false);
      } else {
        alert("Delete fail..");
      }
    });
  };
  const psave = () => {
    // alert(nm);
    const dt = {
      rid: rid,
      rdamt: rdamt,
      rddate: rddate,
      lday: lday,
      famt: famt,
      flag: 0,
    };
    axios.post("http://localhost:8080/rpsave", dt).then((res) => {
      alert("Success..");
      rduser();
      setPShow(false);
    });
  };
  const save = () => {
    // alert(nm);
    const dt = {
      name: nm,
      addr: addr,
      dob: dob,
      gender: gen,
      ocp: ocp,
      acno: acno,
      adharno: adharno,
      panno: panno,
      rdamt: rdamt,
      rddate: rddate,
      nname: nname,
      naddr: naddr,
      nadharno: nadharno,
      npanno: npanno,
    };
    axios.post("http://localhost:8080/save", dt).then((res) => {
      alert("Success..");
      rduser();
      setShow(false);
    });
  };
  const update = () => {
    // alert(nm);
    const dt = {
      rid: rid,
      name: nm,
      addr: addr,
      dob: dob,
      gender: gen,
      ocp: ocp,
      acno: acno,
      adharno: adharno,
      panno: panno,
      rdamt: rdamt,
      rddate: rddate,
      nname: nname,
      naddr: naddr,
      nadharno: nadharno,
      npanno: npanno,
    };
    axios.put("http://localhost:8080/update", dt).then((res) => {
      alert("Success..");
      rduser();
      setUShow(false);
    });
  };
  const rduser = () => {
    axios.get("http://localhost:8080/rduser").then((res) => {
      console.log(res.data);
      setCs(res.data);
    });
  };
  useEffect(() => {
    rduser();
  }, []);
  return (
    <>
      <div class="container mt-3">
        <Button variant="info" onClick={handleShow}>
          Add new RD user
        </Button>
        {/*Update Modal*/}
        <Modal show={ushow} onHide={handleUClose}>
          <Modal.Header closeButton>
            <Modal.Title>Update RdUser Data</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Control
              size="lg"
              type="text"
              value={nm}
              onChange={ugetnm}
              placeholder="Enter Name"
            />
            <Form.Control
              size="lg"
              type="text"
              value={addr}
              onChange={ugetaddr}
              placeholder="Enter Address"
            />
            <Form.Control
              size="lg"
              type="date"
              value={dob}
              onChange={ugetdob}
              placeholder="Enter DOB"
            />
            <Form.Control
              size="lg"
              type="text"
              value={gen}
              onChange={ugetgen}
              placeholder="Enter Gender"
            />
            <Form.Control
              size="lg"
              type="text"
              value={ocp}
              onChange={ugetocp}
              placeholder="Enter Occupation"
            />
            <Form.Control
              size="lg"
              type="date"
              value={rddate}
              onChange={ugetrddate}
              placeholder="Enter Rddate"
            />
            <Form.Control
              size="lg"
              type="text"
              value={rdamt}
              onChange={ugetrdamt}
              placeholder="Enter Rdamt"
            />
            <Form.Control
              size="lg"
              type="text"
              value={acno}
              onChange={ugetacno}
              placeholder="Enter Account number"
            />
            <Form.Control
              size="lg"
              type="text"
              value={adharno}
              onChange={ugetadharno}
              placeholder="Enter Adhar number"
            />
            <Form.Control
              size="lg"
              type="text"
              value={panno}
              onChange={ugetpanno}
              placeholder="Enter Pan number"
            />
            <Form.Control
              size="lg"
              type="text"
              value={nname}
              onChange={ugetnname}
              placeholder="Enter Nominee Name"
            />
            <Form.Control
              size="lg"
              type="text"
              value={naddr}
              onChange={ugetnaddr}
              placeholder="Enter Nominee Address"
            />
            <Form.Control
              size="lg"
              type="text"
              value={nadharno}
              onChange={ugetnadharno}
              placeholder="Enter Nominee Adhaar number"
            />
            <Form.Control
              size="lg"
              type="text"
              value={npanno}
              onChange={ugetnpanno}
              placeholder="Enter Nominee Pan number"
            />
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleUClose}>
              Close
            </Button>
            <Button variant="warning" onClick={update}>
              Update
            </Button>
          </Modal.Footer>
        </Modal>
        <Modal show={show} onHide={handleClose}>
          <Modal.Header closeButton>
            <Modal.Title>Add new RD user</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Control
              size="lg"
              type="text"
              onChange={getnm}
              placeholder="Enter Name"
            />
            <Form.Control
              size="lg"
              type="text"
              onChange={getaddr}
              placeholder="Enter Address"
            />
            <Form.Control
              size="lg"
              type="date"
              onChange={getdob}
              placeholder="Enter DOB"
            />
            <Form.Control
              size="lg"
              type="text"
              onChange={getgen}
              placeholder="Enter Gender"
            />
            <Form.Control
              size="lg"
              type="text"
              onChange={getocp}
              placeholder="Enter Occupation"
            />
            <Form.Control
              size="lg"
              type="date"
              onChange={getrddate}
              placeholder="Enter Rddate"
            />
            <Form.Control
              size="lg"
              type="text"
              onChange={getrdamt}
              placeholder="Enter Rdamt"
            />
            <Form.Control
              size="lg"
              type="text"
              onChange={getacno}
              placeholder="Enter Account number"
            />
            <Form.Control
              size="lg"
              type="text"
              onChange={getadharno}
              placeholder="Enter Adhar number"
            />
            <Form.Control
              size="lg"
              type="text"
              onChange={getpanno}
              placeholder="Enter Pan number"
            />
            <Form.Control
              size="lg"
              type="text"
              onChange={getnname}
              placeholder="Enter Nominee Name"
            />
            <Form.Control
              size="lg"
              type="text"
              onChange={getnaddr}
              placeholder="Enter Nominee Address"
            />
            <Form.Control
              size="lg"
              type="text"
              onChange={getnadharno}
              placeholder="Enter Nominee Adhaar number"
            />
            <Form.Control
              size="lg"
              type="text"
              onChange={getnpanno}
              placeholder="Enter Nominee Pan number"
            />
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary " onClick={handleClose}>
              Close
            </Button>
            <Button variant="primary" onClick={save}>
              Add RD user
            </Button>
          </Modal.Footer>
        </Modal>

        {/*Passbook entry*/}
        <Modal show={pshow} onHide={handlePClose}>
          <Modal.Header closeButton>
            <Modal.Title>RD Passbook Entry</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Control
              size="sm"
              type="number"
              readOnly={true}
              value={rid}
              onChange={prid}
              placeholder="Enter RD user Id"
            />
            <Form.Control
              size="sm"
              type="date"
              readOnly={true}
              value={rddate}
              onChange={pgetrddate}
              placeholder="Enter Rddate"
            />
            <Form.Control
              size="sm"
              type="number"
              readOnly={true}
              value={rdamt}
              onChange={pgetrdamt}
              placeholder="Enter Rd Amount"
            />
            <Form.Control
              size="sm"
              type="number"
              value={lday}
              onChange={pgetlday}
              placeholder="Enter Late days"
            />
            <Form.Control
              size="sm"
              type="number"
              value={famt}
              onChange={pgetfamt}
              placeholder="Enter Fine Amount"
            />
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary " onClick={handlePClose}>
              Close
            </Button>
            <Button variant="primary" onClick={psave}>
              Add Passbook Entry
            </Button>
          </Modal.Footer>
        </Modal>

        {/*Passbook entry*/}
        <Modal show={peshow} onHide={handlePeClose} size="xl">
          <Modal.Header closeButton>
            <Modal.Title>RD Wise Passbook Entry</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <h4>
              {" "}
              Id:{rid} {" | "}Name:{nm} {" | "}
              Total Amount:{total} {" | "}
              Return:{(total * 14) / 100}
              {" | "}
              Matured Amount:{(total * 14) / 100 + total}
            </h4>

            <div class="mt-4 p-5 text-white rounded">
              <table class="table table-dark">
                <thead>
                  <tr>
                    <th scope="col">Pid</th>
                    <th scope="col">Rid</th>
                    <th scope="col">Rddate</th>
                    <th scope="col">Rdamt</th>
                    <th scope="col">Late_day</th>
                    <th scope="col">fine_amt</th>
                  </tr>
                </thead>
                <tbody>
                  {pcs.map((item) => {
                    return (
                      <tr>
                        <td>{item.pid}</td>
                        <td>{item.rid}</td>
                        <td>{item.rddate}</td>
                        <td>{item.rdamt}</td>
                        <td>{item.lday}</td>
                        <td>{item.famt}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary " onClick={handlePeClose}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
        <h2>RD USER DATA</h2>
        <div class="mt-4 p-5 text-white rounded">
          <table class="table table-dark">
            <thead>
              <tr>
                <th scope="col">Rid</th>
                <th scope="col">Name</th>
                <th scope="col">Address</th>
                <th scope="col">DOB</th>
                <th scope="col">Gender</th>
                <th scope="col">Ocp</th>
                <th scope="col">Acno</th>
                <th scope="col">AdharNo</th>
                <th scope="col">PanNo</th>
                <th scope="col">RD_amt</th>
                <th scope="col">RD_date</th>
                <th scope="col">Nominee name</th>
                <th scope="col">Nominee address</th>
                <th scope="col">Nominee adhaar no</th>
                <th scope="col">Nominee pan no</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {cs.map((item) => {
                return (
                  <tr>
                    <td>{item.rid}</td>
                    <td>{item.name}</td>
                    <td>{item.addr}</td>
                    <td>{item.dob}</td>
                    <td>{item.gender}</td>
                    <td>{item.ocp}</td>
                    <td>{item.acno}</td>
                    <td>{item.adharno}</td>
                    <td>{item.panno}</td>
                    <td>{item.rdamt}</td>
                    <td>{item.rddate}</td>
                    <td>{item.nname}</td>
                    <td>{item.naddr}</td>
                    <td>{item.nadharno}</td>
                    <td>{item.npanno}</td>
                    <td>
                      <FaTrash
                        title="Delete Rd user"
                        color="red"
                        variant="danger"
                        onClick={() => del(item.rid)}
                      >
                        Delete
                      </FaTrash>
                      <FaPencilAlt
                        title="Update Rd user"
                        color="blue"
                        variant="warning"
                        onClick={() =>
                          getId(
                            item.rid,
                            item.name,
                            item.addr,
                            item.dob,
                            item.gender,
                            item.ocp,
                            item.acno,
                            item.adharno,
                            item.panno,
                            item.rdamt,
                            item.rddate,
                            item.nname,
                            item.naddr,
                            item.nadharno,
                            item.npanno,
                          )
                        }
                      >
                        Update
                      </FaPencilAlt>{" "}
                      <FaRegAddressBook
                        title="passbook entry"
                        color="yellow"
                        variant="warning"
                        onClick={() =>
                          passbook(item.rid, item.rdamt, item.rddate)
                        }
                      >
                        {" "}
                        Update{" "}
                      </FaRegAddressBook>
                      <FaEye
                        title="View passbook details"
                        onClick={() => getpentry(item.rid, item.name)}
                      ></FaEye>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
